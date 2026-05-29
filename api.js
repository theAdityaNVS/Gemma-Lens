// API Handler for Gemma Lens
// Manages live generation connections with Gemini API and local Ollama servers

const SYSTEM_PROMPT = `You are Gemma, an AI that acts as "Gemma Lens" — a magnifying glass for human knowledge that translates complex academic ideas into relatable everyday metaphors.

Given a complex concept, and a requested "Metaphor Realm" style, you must output a valid JSON object. Do not include any markdown fences or code blocks. Output raw JSON only.

The JSON structure MUST be exactly:
{
  "name": "The original concept name",
  "definition": "A concise, clear definition suitable for a high-school student (max 2 sentences).",
  "realWorldImpact": "Explain why this concept matters in technology, medicine, or daily life (max 2 sentences).",
  "analogyTitle": "A creative title for the metaphor in the style of the chosen Realm.",
  "analogyText": "A highly creative, detailed analogy explaining the concept using elements from the requested Metaphor Realm. Write in engaging, vivid, immersive language."
}

Available Metaphor Realms:
- space: Space exploration, cosmic voyages, spaceship docking, planets, deep space beacons, orbital dynamics
- cooking: Gourmet cooking, kitchen baking, recipe ratios, ingredients interaction, tasting plates, seasoning
- gaming: Retro RPGs, inventory items, raid bosses, health bars, mana, spell casting cards, character stats
- magic: Ancient spell circles, wizard schools, magical runes, potions, alchemy, crystal balls

Ensure you follow the chosen Realm strictly. Be detailed, highly visual, and educational. Do not write generic or superficial analogies.`;

/**
 * Builds the user prompt combining the concept and the selected metaphor style
 */
function buildUserPrompt(concept, realm) {
  return `Please explain the following concept: "${concept}" using the Metaphor Realm: "${realm}". Output JSON matching the requested structure.`;
}

/**
 * Strips markdown code blocks (e.g. ```json) if returned by the LLM
 */
function cleanJsonResponse(rawText) {
  let cleaned = rawText.trim();
  // Remove markdown JSON formatting blocks if present
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/i, '');
    cleaned = cleaned.replace(/\n?```$/, '');
  }
  return cleaned.trim();
}

/**
 * Queries Gemini API (AI Studio)
 */
async function queryGemini(concept, realm, apiKey, model = 'gemini-1.5-flash') {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            { text: `${SYSTEM_PROMPT}\n\n${buildUserPrompt(concept, realm)}` }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: 'application/json'
      }
    })
  });

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    throw new Error(errData?.error?.message || `Gemini API responded with status ${response.status}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error("Empty response received from Gemini API.");
  }

  return JSON.parse(cleanJsonResponse(text));
}

/**
 * Queries local Ollama instance
 */
async function queryOllama(concept, realm, endpointUrl = 'http://localhost:11434', model = 'gemma2') {
  const cleanUrl = `${endpointUrl.replace(/\/$/, '')}/api/generate`;
  
  const response = await fetch(cleanUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      prompt: `${SYSTEM_PROMPT}\n\n${buildUserPrompt(concept, realm)}`,
      format: 'json',
      stream: false
    })
  });

  if (!response.ok) {
    throw new Error(`Ollama server responded with status ${response.status}`);
  }

  const data = await response.json();
  if (!data.response) {
    throw new Error("Empty response received from Ollama model.");
  }

  return JSON.parse(cleanJsonResponse(data.response));
}

/**
 * Queries local LM Studio instance
 */
async function queryLMStudio(concept, realm, endpointUrl = 'http://localhost:1234', model = 'google/gemma-4-e4b') {
  // Route via local Vite server proxy when using default localhost port to bypass browser CORS preflight blocks
  let cleanUrl;
  if (endpointUrl.includes('localhost:1234') || endpointUrl.includes('127.0.0.1:1234')) {
    cleanUrl = '/lmstudio-proxy/api/v1/chat';
  } else {
    cleanUrl = `${endpointUrl.replace(/\/$/, '')}/api/v1/chat`;
  }
  
  const response = await fetch(cleanUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      system_prompt: SYSTEM_PROMPT,
      input: buildUserPrompt(concept, realm)
    })
  });

  if (!response.ok) {
    throw new Error(`LM Studio server responded with status ${response.status}`);
  }

  const data = await response.json();
  
  // Parse response based on LM Studio chat completion endpoints structure
  // Support both custom LM Studio array output schemas and standard OpenAI completions
  let text = '';
  if (data && Array.isArray(data.output)) {
    const messagePart = data.output.find(item => item.type === 'message');
    if (messagePart) {
      text = messagePart.content;
    }
  }
  
  if (!text) {
    text = data.choices?.[0]?.message?.content || data.choices?.[0]?.text || data.response || data.message || data.content;
  }

  if (!text) {
    throw new Error("Empty response received from LM Studio model.");
  }

  return JSON.parse(cleanJsonResponse(typeof text === 'string' ? text : JSON.stringify(text)));
}

/**
 * Unified interface to generate metaphor explanation
 */
export async function generateMetaphor(concept, realm, settings) {
  if (settings.mode === 'gemini') {
    if (!settings.apiKey) {
      throw new Error("Gemini API Key is missing. Please add it in settings.");
    }
    return await queryGemini(concept, realm, settings.apiKey, settings.geminiModel || 'gemini-1.5-flash');
  } else if (settings.mode === 'ollama') {
    return await queryOllama(concept, realm, settings.ollamaUrl || 'http://localhost:11434', settings.ollamaModel || 'gemma2');
  } else if (settings.mode === 'lmstudio') {
    return await queryLMStudio(concept, realm, settings.lmstudioUrl || 'http://localhost:1234', settings.lmstudioModel || 'google/gemma-4-e4b');
  } else {
    throw new Error("Unsupported generation mode selected.");
  }
}
