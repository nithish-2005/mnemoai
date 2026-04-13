# 🧠 Mnemo: The Intelligence Support Engine

[![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind](https://img.shields.io/badge/CSS-Tailwind%20v4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Node](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![Groq](https://img.shields.io/badge/AI-Groq%20Llama%203-f3d122?style=for-the-badge&logo=openai)](https://groq.ai/)

**Mnemo** is a premium, AI-driven customer support ecosystem built with "Hindsight Memory." Unlike standard support bots, Mnemo synthesizes every past interaction into a recursive intelligence layer, allowing it to remember customer frustrations, resolved history, and personal context with near-perfect recall.

---

## ✨ Bespoke Features

### 1. 🔍 Identity Feed & Intelligence Audit
A high-fidelity sidebar that tracks live customer contexts. Move beyond "tickets"—perform session audits that automatically update the identity database.

### 2. 🌊 Neural Mood Flux
Real-time SVG visualization of customer emotional synchronization. The **Identity Resonance** wave adapts as the AI resolves frustrations, giving agents a biological-style telemetry of the user's state.

### 3. 🧠 Recursive Hindsight
The AI doesn't just respond; it reflects. Every assistant message features **Neural Synthesis** tags and "Confidence Scores," ensuring the most context-aware support possible.

### 4. 🎨 Maroon & Sandal Design System
A professional, hand-crafted UI featuring an organic film-grain texture and a warm palette designed for high-focus, premium environments.

---

## 🛠️ Technical Stack

- **Client**: React 18, Vite, Tailwind CSS v4, Lucide Icons.
- **Server**: Node.js, Express, Socket.io (Realtime streaming).
- **Database**: MongoDB (Identity & Memory storage).
- **AI Engine**: Groq SDK (Llama 3-70b/8b) + Gemini (for Hindsight Extraction).

---

## 🚀 Rapid Setup

### 1. Core Engine (Server)
```bash
cd server
npm install
# Create .env with:
# MONGODB_URI=your_uri
# GROQ_API_KEY=your_key
# GEMINI_API_KEY=your_key
npm run dev
```

### 2. Intelligence Interface (Client)
```bash
cd client
npm install
# Create .env with:
# VITE_SERVER_URL=http://localhost:3001
npm run dev
```

---

## 🧪 Architecture Overview

```mermaid
graph TD
    A[Customer] -->|Interactive Stream| B(Mnemo Client)
    B -->|Socket.io| C[Node.js Engine]
    C -->|Context Synthesis| D[Groq AI]
    C -->|Identity Audit| E[(MongoDB)]
    D -->|Hindsight| F[Memory Service]
    F -->|Recursive Loop| E
```

---

## 📜 Identity License
Developed as a premium bespoke solution for AI-powered customer success.

> *"The Support Agent That Never Forgets"*
