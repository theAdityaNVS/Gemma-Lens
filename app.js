// Gemma Lens Master Controller
// Orchestrates state, presets, API connection layers, and metaphor theater widgets

import { presets } from './presets.js';
import { generateMetaphor } from './api.js';

// Application State
const state = {
  selectedConcept: '',
  selectedRealm: 'space',
  currentData: null,
  settings: {
    mode: 'demo',
    apiKey: '',
    geminiModel: 'gemini-1.5-flash',
    ollamaUrl: 'http://localhost:11434',
    ollamaModel: 'gemma2',
    lmstudioUrl: 'http://localhost:1234',
    lmstudioModel: 'google/gemma-4-e4b'
  }
};

// DOM References
const conceptInput = document.getElementById('concept-input-field');
const presetsContainer = document.getElementById('presets-chips-container');
const realmsContainer = document.getElementById('realms-selector-container');
const igniteBtn = document.getElementById('ignite-lens-btn');
const dashboardGrid = document.getElementById('explanation-dashboard-grid');

// Dashboard View Nodes
const vizConceptTagline = document.getElementById('viz-concept-tagline');
const vizConceptDescription = document.getElementById('viz-concept-description');
const definitionContent = document.getElementById('definition-content-text');
const impactContent = document.getElementById('impact-content-text');
const currentRealmBadge = document.getElementById('current-realm-badge');
const metaphorTitle = document.getElementById('metaphor-title-text');
const metaphorStory = document.getElementById('metaphor-story-text');
const interactiveStage = document.getElementById('interactive-metaphor-stage');
const scanningShutter = document.getElementById('lens-scanning-shutter');

// Settings Modal Nodes
const openSettingsBtn = document.getElementById('open-settings-btn');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const settingsModal = document.getElementById('settings-modal-overlay');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const appModeTag = document.getElementById('app-mode-tag');

// Modal Form Nodes
const modeBtns = settingsModal.querySelectorAll('.mode-btn');
const geminiSettings = document.getElementById('gemini-settings-section');
const ollamaSettings = document.getElementById('ollama-settings-section');
const lmstudioSettings = document.getElementById('lmstudio-settings-section');
const geminiKeyInput = document.getElementById('gemini-key-input');
const geminiModelSelect = document.getElementById('gemini-model-select');
const ollamaUrlInput = document.getElementById('ollama-url-input');
const ollamaModelInput = document.getElementById('ollama-model-input');
const lmstudioUrlInput = document.getElementById('lmstudio-url-input');
const lmstudioModelInput = document.getElementById('lmstudio-model-input');

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  renderPresetChips();
  setupEventListeners();
  
  // Set default initial state using first preset
  const firstPreset = Object.keys(presets)[0];
  selectPreset(firstPreset);
});

// Load Config from LocalStorage
function loadSettings() {
  const saved = localStorage.getItem('gemma_lens_config');
  if (saved) {
    try {
      state.settings = { ...state.settings, ...JSON.parse(saved) };
    } catch (e) {
      console.error("Failed to parse settings", e);
    }
  }
  
  // Update Modal inputs
  geminiKeyInput.value = state.settings.apiKey || '';
  geminiModelSelect.value = state.settings.geminiModel || 'gemini-1.5-flash';
  ollamaUrlInput.value = state.settings.ollamaUrl || 'http://localhost:11434';
  ollamaModelInput.value = state.settings.ollamaModel || 'gemma2';
  lmstudioUrlInput.value = state.settings.lmstudioUrl || 'http://localhost:1234';
  lmstudioModelInput.value = state.settings.lmstudioModel || 'google/gemma-4-e4b';
  
  updateAppModeDisplay();
}

// Save Settings to LocalStorage
function saveSettings() {
  state.settings.apiKey = geminiKeyInput.value.trim();
  state.settings.geminiModel = geminiModelSelect.value.trim() || 'gemini-1.5-flash';
  state.settings.ollamaUrl = ollamaUrlInput.value.trim() || 'http://localhost:11434';
  state.settings.ollamaModel = ollamaModelInput.value.trim() || 'gemma2';
  state.settings.lmstudioUrl = lmstudioUrlInput.value.trim() || 'http://localhost:1234';
  state.settings.lmstudioModel = lmstudioModelInput.value.trim() || 'google/gemma-4-e4b';
  
  localStorage.setItem('gemma_lens_config', JSON.stringify(state.settings));
  updateAppModeDisplay();
  
  // Close modal
  settingsModal.classList.remove('active');
  
  // If in demo mode and text input has something that's not a preset, prompt them
  const currentVal = conceptInput.value.trim();
  if (state.settings.mode === 'demo' && currentVal && !presets[currentVal]) {
    // If they customized, revert to closest preset
    selectPreset(Object.keys(presets)[0]);
  }
}

// Update App Mode Header Label
function updateAppModeDisplay() {
  const mode = state.settings.mode;
  if (mode === 'gemini') {
    appModeTag.textContent = 'Gemini Live';
    appModeTag.style.color = 'var(--accent-cyan)';
    appModeTag.style.borderColor = 'var(--accent-cyan-glow)';
  } else if (mode === 'ollama') {
    appModeTag.textContent = 'Ollama Local';
    appModeTag.style.color = 'var(--accent-amber)';
    appModeTag.style.borderColor = 'rgba(255, 158, 0, 0.3)';
  } else if (mode === 'lmstudio') {
    appModeTag.textContent = 'LM Studio';
    appModeTag.style.color = 'var(--accent-cyan)';
    appModeTag.style.borderColor = 'var(--accent-cyan-glow)';
  } else {
    appModeTag.textContent = 'Presets Demo';
    appModeTag.style.color = 'var(--accent-violet)';
    appModeTag.style.borderColor = 'var(--border-glass-glow)';
  }
  
  // Toggle forms active classes
  modeBtns.forEach(btn => {
    if (btn.dataset.mode === mode) {
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-checked', 'false');
    }
  });

  geminiSettings.style.display = (mode === 'gemini') ? 'flex' : 'none';
  ollamaSettings.style.display = (mode === 'ollama') ? 'flex' : 'none';
  lmstudioSettings.style.display = (mode === 'lmstudio') ? 'flex' : 'none';
}

// Render click targets for demo concepts
function renderPresetChips() {
  presetsContainer.innerHTML = '';
  Object.keys(presets).forEach(name => {
    const chip = document.createElement('button');
    chip.className = 'preset-chip';
    chip.textContent = name;
    chip.dataset.concept = name;
    chip.setAttribute('type', 'button');
    chip.addEventListener('click', () => selectPreset(name));
    presetsContainer.appendChild(chip);
  });
}

// Select preset and populate
function selectPreset(name) {
  state.selectedConcept = name;
  conceptInput.value = name;
  
  // Highlight active chip
  const chips = presetsContainer.querySelectorAll('.preset-chip');
  chips.forEach(chip => {
    if (chip.dataset.concept === name) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });

  // Load and display pre-configured explanation
  const data = presets[name];
  if (data) {
    state.currentData = data;
    renderExplanationDashboard();
  }
}

// Render dynamic explanations & widgets
function renderExplanationDashboard() {
  if (!state.currentData) return;

  const data = state.currentData;
  const realm = state.selectedRealm;

  // Show container
  dashboardGrid.style.display = 'grid';
  
  // Fill text details
  vizConceptTagline.textContent = data.name;
  vizConceptDescription.textContent = data.tagline || '';
  definitionContent.textContent = data.definition;
  impactContent.textContent = data.realWorldImpact;

  // Render Metaphor layer (Depends on Realm selection)
  const realmData = data.realms?.[realm] || data.realms?.['space'] || {};
  
  currentRealmBadge.textContent = `REALM: ${realm.toUpperCase()}`;
  metaphorTitle.textContent = realmData.analogyTitle || `${data.name} Metaphor`;
  metaphorStory.innerHTML = realmData.analogyText || 'No analogy pre-loaded.';

  // Visualizer Render
  clearDynamicWidgetEvents();
  if (realmData.visualizerHtml) {
    // We have a custom preset CSS visualizer widget!
    interactiveStage.innerHTML = realmData.visualizerHtml;
    // Embed back scanning shutter inside
    interactiveStage.appendChild(scanningShutter);
    
    // Bind specific scripts for widgets
    bindPresetWidgetEvents(data.name, realm);
  } else {
    // Generate high-tech procedural dynamic canvas representation for custom queries!
    renderProceduralOrb(data.name);
  }
  
  // Scroll to dashboard smoothly
  dashboardGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Clear specific timers or intervals from previous widgets
function clearDynamicWidgetEvents() {
  if (window.zkpTimer) clearInterval(window.zkpTimer);
  window.zkpConfidenceVal = 0;
}

// Set up UI listeners
function setupEventListeners() {
  // Ignite Button
  igniteBtn.addEventListener('click', handleIgniteLens);

  // Settings Modal toggles
  openSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.add('active');
  });
  
  closeSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('active');
  });

  saveSettingsBtn.addEventListener('click', saveSettings);

  // Mode Selection inside Settings
  modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.settings.mode = btn.dataset.mode;
      updateAppModeDisplay();
    });
  });

  // Realms Card selection clicks
  const realmCards = realmsContainer.querySelectorAll('.realm-card');
  realmCards.forEach(card => {
    card.addEventListener('click', () => {
      realmCards.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-checked', 'false');
        c.setAttribute('tabindex', '-1');
      });
      card.classList.add('active');
      card.setAttribute('aria-checked', 'true');
      card.setAttribute('tabindex', '0');
      
      state.selectedRealm = card.dataset.realm;
      
      // If we already have a loaded preset, switch its realm instantly!
      if (state.currentData && presets[state.currentData.name]) {
        renderExplanationDashboard();
      }
    });

    // Keyboard support for ARIA roles
    card.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

// Main logic when clicking the core "Focus Lens" button
async function handleIgniteLens() {
  const queryTerm = conceptInput.value.trim();
  if (!queryTerm) {
    alert("Please type an academic concept or select one of the presets.");
    return;
  }

  // Clear focus states
  const chips = presetsContainer.querySelectorAll('.preset-chip');
  chips.forEach(c => c.classList.remove('active'));

  // Open scanning loading shutter
  scanningShutter.classList.add('active');
  dashboardGrid.style.display = 'grid';
  dashboardGrid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // If in demo mode and concept is a preloaded preset, immediately render it!
  if (state.settings.mode === 'demo') {
    const isPreset = Object.keys(presets).find(k => k.toLowerCase() === queryTerm.toLowerCase());
    if (isPreset) {
      setTimeout(() => {
        scanningShutter.classList.remove('active');
        selectPreset(isPreset);
      }, 900); // Quick cinematic transition delay
      return;
    } else {
      // Guide user that demo mode requires preset list, or they can switch to Live API Mode
      setTimeout(() => {
        scanningShutter.classList.remove('active');
        alert(`"${queryTerm}" is a custom term! To lens any phrase in the universe, click "Connection Settings" at the top and configure a Gemini API key or a local Ollama server. Let me load a standard preset for now!`);
        selectPreset(Object.keys(presets)[0]);
      }, 500);
      return;
    }
  }

  // Live Query Execution (Gemini or local Ollama)
  try {
    const result = await generateMetaphor(queryTerm, state.selectedRealm, state.settings);
    
    // Process generated result
    state.currentData = {
      name: result.name || queryTerm,
      tagline: `Magnifying: ${queryTerm}`,
      definition: result.definition || 'No definition returned.',
      realWorldImpact: result.realWorldImpact || 'No real-world anchor supplied.',
      realms: {
        [state.selectedRealm]: {
          analogyTitle: result.analogyTitle || 'A creative metaphor',
          analogyText: result.analogyText || 'Explanation is processing.'
        }
      }
    };
    
    setTimeout(() => {
      scanningShutter.classList.remove('active');
      renderExplanationDashboard();
    }, 1000);

  } catch (error) {
    console.error("Metaphor generation failed:", error);
    setTimeout(() => {
      scanningShutter.classList.remove('active');
      alert(`Lens Generation Failed: ${error.message}\n\nPlease verify your API Connection details or API key in settings.`);
    }, 400);
  }
}

// Render dynamic pulsing orb for API generated terms
function renderProceduralOrb(name) {
  interactiveStage.innerHTML = `
    <div class="procedural-orb-container">
      <div class="glowing-orb">
        <div class="orb-ring"></div>
        <div class="orb-ring-2"></div>
      </div>
      <div class="procedural-label">GENERATIVE METAPHOR ENGINES LOCK: ${name.toUpperCase()}</div>
    </div>
  `;
  interactiveStage.appendChild(scanningShutter);
}

// Bind custom interactions for each of our handcrafted presets
function bindPresetWidgetEvents(conceptName, realm) {
  // Widget: Schrodinger's Cat observation (Superposition collapse)
  if (conceptName === "Schrödinger's Cat") {
    window.triggerObservation = () => {
      const container = interactiveStage.querySelector(`.cat-${realm}-visualizer`);
      const btn = container.querySelector('.action-btn-mini');
      
      if (container.classList.contains('observed')) {
        // Reset state
        container.classList.remove('observed');
        btn.textContent = getObserverBtnLabel(realm, false);
      } else {
        // Trigger collapse
        container.classList.add('observed');
        btn.textContent = getObserverBtnLabel(realm, true);
      }
    };
  }

  // Widget: Zero-Knowledge Proof simulator
  if (conceptName === "Zero-Knowledge Proofs") {
    window.zkpConfidenceVal = 0;
    window.runZkpTest = () => {
      const container = interactiveStage.querySelector(`.zkp-${realm}-visualizer`);
      const confidenceSpan = container.querySelector('.zkp-confidence');
      
      if (realm === 'space') {
        const ship = container.querySelector('.ship-token');
        ship.style.transform = 'translateX(60px) translateY(-15px) scale(0.8)';
        
        setTimeout(() => {
          ship.style.transform = 'translateX(120px) translateY(0px) scale(1)';
          incrementZkpConfidence(confidenceSpan);
        }, 800);
      } else if (realm === 'cooking') {
        const oven = container.querySelector('.baking-oven');
        oven.textContent = '🥣 Mixing Secret Batter...';
        oven.style.borderColor = 'var(--accent-cyan)';
        
        setTimeout(() => {
          oven.textContent = '🧁 Perfect Cake Baked!';
          oven.style.borderColor = 'var(--accent-magenta)';
          incrementZkpConfidence(confidenceSpan);
        }, 800);
      } else if (realm === 'gaming') {
        const shroud = container.querySelector('.cardboard-shroud');
        shroud.style.background = 'rgba(0,0,0,0.4)';
        
        setTimeout(() => {
          shroud.style.background = 'rgba(0,0,0,0.85)';
          incrementZkpConfidence(confidenceSpan);
        }, 800);
      } else if (realm === 'magic') {
        const bottleA = container.querySelector('.red-potion');
        const bottleB = container.querySelector('.green-potion');
        bottleA.style.transform = 'translateY(-10px) rotate(5deg)';
        bottleB.style.transform = 'translateY(10px) rotate(-5deg)';
        
        setTimeout(() => {
          bottleA.style.transform = 'none';
          bottleB.style.transform = 'none';
          incrementZkpConfidence(confidenceSpan);
        }, 800);
      }
    };
  }

  // Widget: Transformer Self-Attention interactive vector networks
  if (conceptName === "Transformer Self-Attention") {
    const parentContainer = interactiveStage.querySelector(`.attention-${realm}-visualizer`);
    if (!parentContainer) return;

    const nodeSelector = `.active-node, .space-node, .dish-node, .battle-node, .rune-node`;
    const nodes = parentContainer.querySelectorAll(nodeSelector);
    const canvas = document.createElement('div');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    parentContainer.appendChild(canvas);

    // Initial beams focused on the central node
    const centerNode = parentContainer.querySelector('.active-node');
    drawAttentionBeams(centerNode, nodes, canvas, realm);

    // Dynamic hover bindings to shift self-attention nodes
    nodes.forEach(node => {
      node.addEventListener('mouseenter', () => {
        nodes.forEach(n => n.classList.remove('active-node'));
        node.classList.add('active-node');
        drawAttentionBeams(node, nodes, canvas, realm);
      });
    });
  }
}

// Helper to determine Schrödinger observation action text
function getObserverBtnLabel(realm, isObserved) {
  if (isObserved) {
    if (realm === 'space') return "Reset Quantum Nebula";
    if (realm === 'cooking') return "Reseal Clay Stew";
    if (realm === 'gaming') return "Buy New Loot Crate";
    return "Re-drape Mystical Shroud";
  } else {
    if (realm === 'space') return "Send Scanner Ping";
    if (realm === 'cooking') return "Crack Pot Seal";
    if (realm === 'gaming') return "Open Loot Crate";
    return "Lift Mystical Shroud";
  }
}

// Increment ZKP Cryptographic verifier confidence levels
function incrementZkpConfidence(spanNode) {
  if (window.zkpConfidenceVal === 0) {
    window.zkpConfidenceVal = 50;
  } else if (window.zkpConfidenceVal === 50) {
    window.zkpConfidenceVal = 75;
  } else if (window.zkpConfidenceVal === 75) {
    window.zkpConfidenceVal = 93.75;
  } else if (window.zkpConfidenceVal === 93.75) {
    window.zkpConfidenceVal = 99.99;
  } else {
    window.zkpConfidenceVal = 100;
  }
  
  spanNode.textContent = `${window.zkpConfidenceVal}%`;
  if (window.zkpConfidenceVal >= 99) {
    spanNode.style.color = 'var(--accent-magenta)';
    spanNode.style.textShadow = '0 0 10px rgba(247, 37, 133, 0.4)';
  } else {
    spanNode.style.color = 'var(--accent-cyan)';
    spanNode.style.textShadow = 'none';
  }
}

// Compute and draw vectors lines representing self-attention weights
function drawAttentionBeams(focusNode, allNodes, canvasNode, realm) {
  canvasNode.innerHTML = '';
  if (!focusNode) return;

  const focusRect = {
    x: focusNode.offsetLeft + focusNode.offsetWidth / 2,
    y: focusNode.offsetTop + focusNode.offsetHeight / 2
  };

  // Define HSL weights depending on which realm we are in
  let strokeColor = 'var(--accent-cyan)';
  if (realm === 'cooking') strokeColor = 'var(--accent-magenta)';
  if (realm === 'gaming') strokeColor = 'var(--accent-amber)';
  if (realm === 'magic') strokeColor = 'var(--accent-violet)';

  allNodes.forEach(node => {
    if (node === focusNode) return;

    const targetRect = {
      x: node.offsetLeft + node.offsetWidth / 2,
      y: node.offsetTop + node.offsetHeight / 2
    };

    // Calculate length and angles
    const dx = targetRect.x - focusRect.x;
    const dy = targetRect.y - focusRect.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * 180 / Math.PI;

    // Attention Weight (Simulated based on data associations)
    let weight = 0.2;
    const activeName = focusNode.dataset.word || focusNode.dataset.ingredient || focusNode.dataset.unit || focusNode.dataset.rune;
    const targetName = node.dataset.word || node.dataset.ingredient || node.dataset.unit || node.dataset.rune;

    if (activeName === 'Bank' && targetName === 'Money') weight = 0.9;
    if (activeName === 'Bank' && targetName === 'Water') weight = 0.1;
    if (activeName === 'Lemon' && targetName === 'Sugar') weight = 0.95;
    if (activeName === 'Lemon' && targetName === 'Garlic') weight = 0.15;
    if (activeName === 'Hero' && targetName === 'Dragon') weight = 0.85;
    if (activeName === 'Hero' && targetName === 'Slime') weight = 0.1;
    if (activeName === 'Flame' && targetName === 'Shield') weight = 0.8;
    if (activeName === 'Flame' && targetName === 'Rain') weight = 0.9;

    // Draw Vector line elements
    const beam = document.createElement('div');
    beam.className = 'beam-line';
    beam.style.width = `${distance}px`;
    beam.style.left = `${focusRect.x}px`;
    beam.style.top = `${focusRect.y}px`;
    beam.style.transform = `rotate(${angle}deg)`;
    beam.style.height = `${Math.max(1, weight * 4)}px`;
    beam.style.background = `linear-gradient(90deg, ${strokeColor}, transparent)`;
    beam.style.opacity = weight;
    
    // Insert
    canvasNode.appendChild(beam);
  });
}
