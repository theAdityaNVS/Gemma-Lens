// Presets library for Gemma Lens
// Includes high-fidelity explanations across multiple metaphor realms (styles)

export const presets = {
  "Quantum Entanglement": {
    name: "Quantum Entanglement",
    tagline: "Locked fates of separated particles, ignoring distance.",
    definition: "A physical phenomenon occurring when pairs or groups of particles are generated or interact in such a way that the quantum state of each particle cannot be described independently of the others, even when the particles are separated by vast distances.",
    realWorldImpact: "It is the foundational engine behind quantum computers (which solve equations in seconds that would take classical supercomputers millennia), secure quantum satellite communications, and teleportation of quantum states.",
    realms: {
      space: {
        analogyTitle: "The Cosmic Twins",
        analogyText: "Imagine two custom cosmic capsules forged from the exact same star-core. One capsule is placed in a space station orbiting Earth, and its twin is sent to the far edge of the Andromeda galaxy. Due to their shared origin, they are bound by a cosmic tether. When an astronaut on Earth opens their capsule and discovers it is glowing with a <strong>blue star flare</strong>, the capsule in Andromeda instantly starts glowing with a <strong>red star flare</strong>. Even though they are separated by billions of light-years, the state of one capsule immediately determines the state of the other without any lag or signal traveling between them.",
        visualizerHtml: `
          <div class="quantum-space-visualizer">
            <div class="capsule blue-capsule pulse-blue">
              <div class="capsule-core">✨</div>
              <div class="capsule-label">Capsule A (Earth)</div>
            </div>
            <div class="laser-beam"></div>
            <div class="capsule red-capsule pulse-red">
              <div class="capsule-core">🌟</div>
              <div class="capsule-label">Capsule B (Andromeda)</div>
            </div>
          </div>
        `
      },
      cooking: {
        analogyTitle: "The Linked Soufflés",
        analogyText: "Imagine a magical baking recipe where you whip a single batch of egg-whites and divide them into two soufflé ramekins. You bake one in Paris and the other in Tokyo. They share a culinary connection that ignores distance. The moment a pastry chef in Paris pokes their soufflé and causes it to <strong>collapse</strong>, the soufflé in Tokyo instantly <strong>puffs up into a perfect, towering dome</strong>. They are inextricably bound; you cannot alter the temperature or texture of one pastry without its twin instantly reacting in perfect, delicious opposition.",
        visualizerHtml: `
          <div class="cooking-visualizer">
            <div class="pan collapsed">
              <div class="pastry collapsed-souffle">🥞</div>
              <div class="pastry-label">Soufflé A (Paris) - Flat</div>
            </div>
            <div class="connection-line"></div>
            <div class="pan puffed">
              <div class="pastry puffed-souffle">🧁</div>
              <div class="pastry-label">Soufflé B (Tokyo) - Tall</div>
            </div>
          </div>
        `
      },
      gaming: {
        analogyTitle: "The Soul-Bound Rings",
        analogyText: "In a multiplayer RPG, you and your coop partner equip twin Legendary Soul-Bound Rings forged by the same alchemist. If your partner gets ambushed in a dark cave and their ring activates a glowing <strong>ice barrier</strong>, your ring on a sunny beach miles away instantly ignites a <strong>blazing fire shield</strong>. There is no internet connection or magical eagle carrying a message between you; the two rings simply exist as a single shared item spread across two different characters in the game.",
        visualizerHtml: `
          <div class="gaming-visualizer">
            <div class="ring ice-ring animate-float">
              <div class="ring-core">❄️</div>
              <div class="ring-label">Ring 1: Ice State</div>
            </div>
            <div class="spark-line"></div>
            <div class="ring fire-ring animate-float-delayed">
              <div class="ring-core">🔥</div>
              <div class="ring-label">Ring 2: Fire State</div>
            </div>
          </div>
        `
      },
      magic: {
        analogyTitle: "The Mirror Runes",
        analogyText: "Imagine two ancient runes carved into twin moonstones. A wizard places one moonstone on a pedestal in the High Citadel and the other in the Deep Dungeon. If a sorcerer smears dark charcoal ink over the rune in the Citadel to **darken** it, the rune in the Dungeon instantly flashes with a **radiant silver light**. Space is an illusion to these moonstones; they are bound by a single spell, vibrating as a singular unit across different dimensions.",
        visualizerHtml: `
          <div class="magic-visualizer">
            <div class="stone dark-rune">
              <div class="rune-symbol">🔮</div>
              <div class="stone-label">Citadel Stone: Dark</div>
            </div>
            <div class="portal-link"></div>
            <div class="stone light-rune">
              <div class="rune-symbol">🧿</div>
              <div class="stone-label">Dungeon Stone: Radiant</div>
            </div>
          </div>
        `
      }
    }
  },
  "Schrödinger's Cat": {
    name: "Schrödinger's Cat",
    tagline: "Existing in all possible states until observed.",
    definition: "A thought experiment illustrating a paradox of quantum mechanics, where a particle exists in a 'superposition' of multiple states simultaneously until it interacts with or is measured by the external world.",
    realWorldImpact: "This concept is key to building quantum bits (qubits) for quantum computers. Unlike classical bits that can only be 0 or 1, qubits can be both 0 and 1 at the same time, allowing exponentially faster computations.",
    realms: {
      space: {
        analogyTitle: "The Unscanned Probe",
        analogyText: "Imagine sending an automated explorer probe inside a dense, radioactive cosmic nebula. A meteor might have struck it, or it might have successfully landed on an alien world. Until your mission control antenna receives the first telemetry ping and <strong>observes the ship</strong>, the probe is mathematically considered to be <strong>both a crashed wreck and a fully functional flagship</strong> in a combined cosmic cloud. The universe holds both realities as equally true in superposition until the sensor dish locks onto the signal.",
        visualizerHtml: `
          <div class="cat-space-visualizer">
            <div class="nebula-cloud">
              <div class="ghost-ship broken">🛸 (Crashed Wreck)</div>
              <div class="ghost-ship intact">🛸 (Active Flagship)</div>
              <div class="scanner-cone"></div>
            </div>
            <button class="action-btn-mini" onclick="window.triggerObservation()">Send Scanner Ping</button>
          </div>
        `
      },
      cooking: {
        analogyTitle: "The Sealed Tasting Crock",
        analogyText: "Imagine slow-cooking a legendary medieval beef stew in a heavy, sealed clay pot that cannot be opened without breaking the seal. You added a rare alchemical herb that might have fermented into a <strong>sweet nectar</strong> or spoiled into a <strong>sour vinegar</strong>. Until you crack the clay open and take a spoonful, the stew exists in culinary limbo—it is <strong>simultaneously delicious and completely ruined</strong>. Only the act of tasting forces the culinary molecules to lock into one flavor profile.",
        visualizerHtml: `
          <div class="cat-cooking-visualizer">
            <div class="clay-pot animate-wiggle">
              <span class="pot-emoji">🍯</span>
              <div class="stew-cloud">
                <span class="stew-state vinegar">🤢 Acidic Vinegar</span>
                <span class="stew-state nectar">😋 Sweet Nectar</span>
              </div>
            </div>
            <button class="action-btn-mini" onclick="window.triggerObservation()">Crack Pot Seal</button>
          </div>
        `
      },
      gaming: {
        analogyTitle: "The Unopened Loot Crate",
        analogyText: "Imagine defeating a raid boss and receiving a glowing Epic Loot Box. The drop table states it contains either the **Legendary Dragon Sword** or a **Common Rusty Dagger**. Until you double-click the box in your inventory and 'observe' the items, the box physically holds **both weapons in a combined digital state**. The game code treats the inventory slot as containing both an epic blade and a piece of garbage until the opening animation runs.",
        visualizerHtml: `
          <div class="cat-gaming-visualizer">
            <div class="loot-box glow-purple">
              <span class="box-emoji">📦</span>
              <div class="loot-contents">
                <span class="loot-item sword">⚔️ Dragon Sword</span>
                <span class="loot-item dagger">🗡️ Rusty Dagger</span>
              </div>
            </div>
            <button class="action-btn-mini" onclick="window.triggerObservation()">Open Loot Crate</button>
          </div>
        `
      },
      magic: {
        analogyTitle: "The Shrouded Altar",
        analogyText: "An initiate wizard places an enchanted phoenix egg inside a gold-plated sarcophagus. According to the spell, the egg is currently in a state of mystical flux: it is both an **unhatched egg** and a **flaming phoenix bird**. Until a high priest removes the shroud and looks inside, the altar radiates a combined magic representing both states at once. The act of looking collapses the magic and forces the phoenix into physical form.",
        visualizerHtml: `
          <div class="cat-magic-visualizer">
            <div class="sarcophagus">
              <span class="box-emoji">⚰️</span>
              <div class="altar-flame">✨🔮✨</div>
              <div class="magic-flux">
                <span class="magic-state egg">🥚 Golden Egg</span>
                <span class="magic-state bird">🦅 Fire Phoenix</span>
              </div>
            </div>
            <button class="action-btn-mini" onclick="window.triggerObservation()">Lift Mystical Shroud</button>
          </div>
        `
      }
    }
  },
  "Transformer Self-Attention": {
    name: "Transformer Self-Attention",
    tagline: "Connecting relevant words to understand context dynamically.",
    definition: "A mechanism in artificial neural networks (especially Large Language Models) that allows the model to dynamically focus on different parts of an input sequence of words to calculate their relative importance and context.",
    realWorldImpact: "It is the secret sauce behind modern Generative AI, enabling ChatGPT, Claude, and Gemma to understand long sentences, write fluent code, and maintain context across entire paragraphs rather than processing word-by-word.",
    realms: {
      space: {
        analogyTitle: "The Orbital Gravity Beacons",
        analogyText: "Imagine a convoy of spaceships flying in a fleet. Instead of blindly following the ship directly in front of them, each vessel activates an **orbital gravity sensor**. When a ship named <i>'Bank'</i> is flying, it scans the rest of the fleet. If it detects ships named <i>'River'</i> and <i>'Water'</i> nearby, it shifts its thrusters to align with them. If it instead detects ships named <i>'Money'</i> and <i>'Robbery'</i>, it aligns with a completely different vector. Each ship constantly measures its 'gravitational pull' to every other ship, understanding its true flight vector based on the entire fleet's alignment.",
        visualizerHtml: `
          <div class="attention-space-visualizer">
            <div class="space-nodes">
              <div class="space-node active-node" data-word="Bank">🛰️ Bank</div>
              <div class="space-node" data-word="River" style="top:20%; left:80%;">🌊 River</div>
              <div class="space-node" data-word="Money" style="top:75%; left:75%;">💰 Money</div>
              <div class="space-node" data-word="Water" style="top:80%; left:15%;">💧 Water</div>
            </div>
            <div class="gravity-connections"></div>
            <div style="margin-top: 10px; font-size: 0.8rem; color: #a18cd1;">Hover over terms in the theater to alter focus!</div>
          </div>
        `
      },
      cooking: {
        analogyTitle: "The Master Chef's Flavor Symphony",
        analogyText: "Imagine baking a complex five-course dessert. When a chef tastes a single ingredient like <i>'Lemon'</i>, they don't taste it in isolation. Instead, they dynamically evaluate its relationship to every other ingredient on the counter. If they detect <i>'Sugar'</i> and <i>'Cream'</i>, the lemon functions as a **sweet pie filling**. If they detect <i>'Garlic'</i> and <i>'Rosemary'</i>, it functions as a **savory sauce marinade**. The ingredient 'attends' to all other flavor profiles on the table, adjusting its role to create a unified taste symphony.",
        visualizerHtml: `
          <div class="attention-cooking-visualizer">
            <div class="dish-nodes">
              <div class="dish-node active-node" data-ingredient="Lemon">🍋 Lemon</div>
              <div class="dish-node" data-ingredient="Sugar" style="top:25%; left:75%;">🍚 Sugar</div>
              <div class="dish-node" data-ingredient="Garlic" style="top:75%; left:75%;">🧄 Garlic</div>
              <div class="dish-node" data-ingredient="Cream" style="top:80%; left:20%;">🥛 Cream</div>
            </div>
            <div class="flavor-beams"></div>
          </div>
        `
      },
      gaming: {
        analogyTitle: "The Threat-Assessment Grid",
        analogyText: "Imagine a tactical strategy game where your commander unit is standing on a battlefield. Instead of looking only at the enemy closest to them, the commander's computer runs a **dynamic threat assessment grid**. It scans the entire map, drawing lines of varying thickness to every other entity: thick, heavy red lines to the **Dragon Boss** preparing a fire attack, and thin, faint lines to the harmless **slime monsters** in the corner. The commander understands their current safety rating by weighing all entities simultaneously based on context.",
        visualizerHtml: `
          <div class="attention-gaming-visualizer">
            <div class="battle-nodes">
              <div class="battle-node active-node" data-unit="Hero">🛡️ Hero</div>
              <div class="battle-node" data-unit="Dragon" style="top:15%; left:70%;">🐉 Dragon (BOSS)</div>
              <div class="battle-node" data-unit="Slime" style="top:75%; left:75%;">🟢 Slime (Low)</div>
              <div class="battle-node" data-unit="Mage" style="top:80%; left:20%;">🧙 Mage (Buff)</div>
            </div>
            <div class="threat-lines"></div>
          </div>
        `
      },
      magic: {
        analogyTitle: "The Rune Network",
        analogyText: "An archmage writes a magical scroll. When they scribe the rune **'Flame'**, the rune glows and sprouts spectral threads connecting to all other runes in the spellcircle. If it connects strongly to the **'Shield'** rune, it creates a defensive barrier. If it connects to the **'Rain'** rune, the spell shifts, casting a steaming fog. The rune gathers its power by communicating in parallel with every other inscribed mark in the circle.",
        visualizerHtml: `
          <div class="attention-magic-visualizer">
            <div class="rune-nodes">
              <div class="rune-node active-node" data-rune="Flame">🔥 Flame</div>
              <div class="rune-node" data-rune="Shield" style="top:20%; left:80%;">🛡️ Shield</div>
              <div class="rune-node" data-rune="Rain" style="top:75%; left:75%;">🌧️ Rain</div>
              <div class="rune-node" data-rune="Sword" style="top:80%; left:20%;">⚔️ Sword</div>
            </div>
            <div class="spell-threads"></div>
          </div>
        `
      }
    }
  },
  "Zero-Knowledge Proofs": {
    name: "Zero-Knowledge Proofs",
    tagline: "Proving you know a secret without revealing it.",
    definition: "A cryptographic method by which one party (the prover) can prove to another party (the verifier) that a given statement is true, without conveying any information apart from the fact that the statement is indeed true.",
    realWorldImpact: "It is the gold standard of online privacy. It enables secure password authentication (proving you know your password without sending it over the network), private blockchain transactions, and secure identity verification.",
    realms: {
      space: {
        analogyTitle: "The Alien Gate Portal",
        analogyText: "Imagine there is a secret ring-shaped space tunnel that requires a **cosmic passcode** to open a secret partition in the middle. You want to prove to an alien checkpoint officer that you know the passcode, but you don't want them to steal it. You fly into the portal while they watch from outside. You enter Path A. After you disappear, the officer shouts over the radio: <i>'Fly out of Path B!'</i> You use the passcode to open the partition and exit through Path B. By repeating this multiple times, the officer is 100% convinced you have the key, yet they never once heard the code.",
        visualizerHtml: `
          <div class="zkp-space-visualizer">
            <div class="portal-ring">
              <div class="portal-side side-a">Path A</div>
              <div class="portal-gate locked">🔒 Passcode Gate</div>
              <div class="portal-side side-b">Path B</div>
            </div>
            <div class="ship-token">🚀</div>
            <button class="action-btn-mini" onclick="window.runZkpTest()">Simulate Proof Run</button>
            <div class="zkp-status-box">Verifier confidence: <span class="zkp-confidence">0%</span></div>
          </div>
        `
      },
      cooking: {
        analogyTitle: "The Secret Chocolate Recipe",
        analogyText: "Imagine you claim to know the secret ingredient in a legendary cake (let's say it's *saffron*). To prove you know it to a rival chef without revealing it, they put you in a sealed kitchen with a plain chocolate batter. They write a blind taste card. You go in, bake the cake, and add the secret ingredient. The cake is baked, and you hand it out. They taste it and verify it has the perfect signature flavor profile. You have proved you know the recipe without ever giving them the ingredient list.",
        visualizerHtml: `
          <div class="zkp-cooking-visualizer">
            <div class="kitchen-box">
              <div class="secret-vault">🔒 Vault (Secret: Saffron)</div>
              <div class="baking-oven">🧁 Baking Cake...</div>
            </div>
            <button class="action-btn-mini" onclick="window.runZkpTest()">Simulate Taste Test</button>
            <div class="zkp-status-box">Verifier confidence: <span class="zkp-confidence">0%</span></div>
          </div>
        `
      },
      gaming: {
        analogyTitle: "Where's Waldo in a Dungeon?",
        analogyText: "You find the secret hidden chest on a massive, complex game map containing millions of pixels. To prove to your friend that you know where it is without spoiling its exact location, you take a giant piece of cardboard that is twice the size of the screen. You cut a tiny chest-sized hole in the middle, place it over the screen so *only* the chest is visible through the slot. Your friend sees the chest, proving it exists and that you found it, but they have no idea where it is on the map.",
        visualizerHtml: `
          <div class="zkp-gaming-visualizer">
            <div class="map-board">
              <div class="cardboard-shroud">
                <div class="cutout-hole">🔑 Secret Key</div>
              </div>
            </div>
            <button class="action-btn-mini" onclick="window.runZkpTest()">Align Shroud Hole</button>
            <div class="zkp-status-box">Verifier confidence: <span class="zkp-confidence">0%</span></div>
          </div>
        `
      },
      magic: {
        analogyTitle: "The Magic Color Chamber",
        analogyText: "Imagine your friend is colorblind and cannot tell the difference between a red magic potion and a green magic potion. You want to prove you can tell them apart without telling them which is which. You hand them the bottles. They put them behind their back, optionally swap them, and show them to you. You instantly tell them if they swapped them. By doing this 10 times in a row, they are mathematically convinced you can see the color difference, yet they still don't know which potion is red and which is green.",
        visualizerHtml: `
          <div class="zkp-magic-visualizer">
            <div class="potion-bottles">
              <div class="potion red-potion">🧪 Potion A</div>
              <div class="potion green-potion">🧪 Potion B</div>
            </div>
            <button class="action-btn-mini" onclick="window.runZkpTest()">Simulate Potion Swap</button>
            <div class="zkp-status-box">Verifier confidence: <span class="zkp-confidence">0%</span></div>
          </div>
        `
      }
    }
  }
};
