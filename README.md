# 🚀 Mobile AI RAG & Sub-50ms Live Stream Engine

> A high-performance, full-stack showcase project demonstrating real-time mobile interfaces (React Native / Expo), fast TypeScript backend services (Fastify), local vector search (`sqlite-vec`), and a 13.6M+ variant semantic caching layer.

---

## 🌟 Architecture Overview

```mermaid
graph TD
    A[Expo React Native App] -->|HTTP / WebSockets| B[Fastify TypeScript API]
    B -->|Semantic Cache Hit ~44ms| C[(SQLite Cache 13.6M Variants)]
    B -->|Cache Miss / RAG Pipeline| D[(sqlite-vec Isolated Vector DB)]
    D -->|Evidence Extraction| E[DeepSeek / Gemini LLM Engine]
    B -->|Sub-50ms Live Frame Stream| F[Live Camera Scanner Protocol]
```

---

## 🔥 Key Technical Features

1. **Sub-50ms Live Video Frame Processing:**
   * High-speed Fastify route handler receiving continuous camera frames and audio snippets.
   * Instant bounding box detection and real-time safety/diagnostic alerts without upload delay.

2. **13.6M+ Variant Semantic Caching Layer:**
   * Pre-computed combinatoric variant matching in SQLite.
   * Bypasses LLM API generation on cache hits, yielding **~44ms response latency** and zero API cost.

3. **Isolated Vector RAG (`sqlite-vec`):**
   * Embeds 245 chunks across 19 historical archives, municipal documents, and 43-village deep research.
   * Grounded narrative persona preventing hallucinations and ensuring strict evidence verification.

4. **Cross-Platform React Native App:**
   * Clean UI with dynamic Chat interface, rich Transit & Google/Apple Maps cards, and pulsing radar proximity indicators.
   * Offline-first support with fallback handling.

---

## 📁 Repository Structure

```
showcase-mobile-ai-rag/
├── server/
│   ├── src/
│   │   ├── index.ts        # Fastify server entrypoint & routes
│   │   ├── rag.ts          # sqlite-vec vector search engine & prompt builder
│   │   └── cache.ts        # Fast SQLite semantic caching layer
│   └── package.json
└── mobile/
    ├── src/
    │   ├── App.tsx         # React Native Expo main chat & scanner interface
    │   └── components/     # Rich cards, maps & live scanner modal
    └── package.json
```

---

## 🚀 Quick Start (Local Setup)

### Server Setup

```bash
cd server
npm install
npm run dev
```

Server runs at `http://localhost:3000`.

### Mobile App Setup

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go on iOS or Android.

---

## 🛠️ Tech Stack & Dependencies

* **Frontend / Mobile:** React Native, Expo, TypeScript, Tailwind CSS / React Native StyleSheet
* **Backend:** Node.js, Fastify, TypeScript, Prisma ORM
* **Database & Vector Search:** SQLite, `better-sqlite3`, `sqlite-vec`
* **AI Providers:** DeepSeek-R1 / V3, Google Gemini, OpenAI APIs

---

## 📄 License

MIT License. Designed & Developed by [Furkan Polattimur](https://github.com/behisob).
