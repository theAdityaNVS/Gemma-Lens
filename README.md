# 🔍 Gemma Lens

> **Goal**: Understanding complex ideas via familiar metaphors.
> Designed and built for the **Build by Gemma Hackathon**.

Gemma Lens is a premium, highly interactive single-page web application that takes highly technical, abstract, or academic concepts and translates them into simple, relatable analogies. It is built entirely using **Semantic HTML5**, **Vanilla CSS3**, and **ES6+ JavaScript** under the **Antigravity Dark** design system.

---

## ⏱️ Live Demo Highlights

Out of the box, Gemma Lens runs in a **fully interactive Demo Mode** featuring preloaded, high-fidelity conceptual metaphors for several difficult topics across four distinct **Metaphor Realms**. Switch realms on the fly to see how the exact same concept maps to totally different environments:

1. 🚀 **Cosmic Voyage**: Cosmic capsules, fleet docking, orbital gravity sensors, and alien gates.
2. 🍲 **Gourmet Kitchen**: Paris-to-Tokyo recipe soufflés, flavor profiles, and blind taste baking tests.
3. 🎮 **Retro RPG Gaming**: Soul-bound legendary items, loot boxes, threat assessment grids, and pixel cardboard covers.
4. 🔮 **Ancient Magic**: CITADEL volcanic stone runes, shrouded altars, magical rune scroll networks, and alchemical potion swaps.

---

## 🎭 The 3-Layer Explanation Architecture

Gemma Lens provides three distinct disclosure levels to ensure comprehensive understanding:

* **Layer 1: The Concise Definition**: An accurate, bite-sized definition written specifically for high-school level students.
* **Layer 2: The Real-World Anchor**: Explains exactly *why* the concept matters in daily life, technology, or scientific progress (e.g. why quantum entanglement is the key to building quantum computers).
* **Layer 3: The Metaphor Theater**: The crown jewel. It pairs a detailed, highly imaginative analogical narrative with a **dynamic CSS-animated interactive visualizer widget**:
  * **Quantum Entanglement**: Click and interact with twin moonstones, linked baking pans, and floating alchemical rings to see locked states change in real-time.
  * **Schrödinger's Cat Superposition**: Click *Send Scanner Ping* or *Crack Pot Seal* to fire a visual laser beam, collapsing the superposition state into one definitive, highlighted result!
  * **Transformer Self-Attention Beams**: Hover over different battlefield entities, planetary nodes, or baking ingredients to **dynamically shift Gemma's attention**, live-recalculating coordinate angles and line weights on the fly!
  * **Zero-Knowledge Proofs**: Click *Simulate Proof* to animate spaceships traveling through hidden tunnels, and watch a **Verifier Cryptographic Confidence Counter** scale up (`0% → 50% → 75% → 93.75% → 99.99%`) to mathematically verify key possession!
  * **Generative Procedural Orb**: For custom generated concepts, renders a gorgeous, floating glowing neon orb with orbital rings spinning in dual directions.

---

## 🔌 Triple API Backend Connectivity

To lens *any custom phrase or technical concept in the universe*, Gemma Lens features an overlay modal (`⚡ Connection Settings` in the top right) to connect with:

1. **Google Gemini API**: High-speed direct client-to-server connection using a free API Key from Google AI Studio.
2. **Local Ollama Server**: Hook directly into a locally running model (`gemma2`, `gemma2:2b`, `gemma2:9b`) at `http://localhost:11434`.
3. **Local LM Studio Server**: Connect directly with local models like **Gemma 4** (`google/gemma-4-e4b`) served locally at `http://localhost:1234/api/v1/chat`.

---

## 🛡️ CORS Preflight Bypass Architecture (Vite Reverse Proxy)

When a browser script on `localhost:3000` attempts to query a local model server (such as LM Studio on `localhost:1234`), the browser automatically sends an **OPTIONS method CORS preflight request** to verify safety. Because some custom local endpoints in LM Studio don't support `OPTIONS` calls, the browser blocks the query.

To solve this, Gemma Lens implements a **Vite Server-Side Reverse Proxy**:
* **Backend Forwarding**: The Vite server configuration in `vite.config.js` sets up a relative proxy endpoint `/lmstudio-proxy` pointing to `http://localhost:1234`.
* **Dynamic Rerouting**: When `api.js` detects a request targeting the default `localhost:1234` server, it transparently rewrites the URL to use this relative path.
* **Result**: Browser CORS preflight checks are bypassed (since it stays on origin `localhost:3000`), allowing seamless, zero-config connections to your local **Gemma 4** model!

---

## ⚙️ Quick Start Guide

### 1. Prerequisits
Make sure you have Node.js and **pnpm** (or npm) installed on your system.

### 2. Installation
Clone the repository, enter the folder, and install Vite dependencies:
```bash
pnpm install
```

### 3. Start Development Server
Launch the local server:
```bash
pnpm dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 4. Build Production Bundle
To compile and bundle assets into high-performance static files (`dist/` folder):
```bash
pnpm run build
```

---

## 📜 Credits & License
Developed for the **Build by Gemma Hackathon** by **Claude Nadamuni** (claude.nadamuni@gmail.com).

*License: MIT. Design System built on Antigravity Premium Dark guidelines.*
