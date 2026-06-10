# AR AI Grader

Socratic AI tutor for **Grade 11 Quantitative Aspects of Chemical Change** (CAPS), designed to embed alongside [JigSpace](https://jig.space) AR experiences.

**Zero-cost by default** — uses [Ollama](https://ollama.com) locally (no API keys, no token costs).

## Features

- **Free local LLM** — Ollama + Llama 3.2 3B (offline, fast on CPU laptops)
- **Streaming responses** — Vercel AI SDK with live tutor text
- **Optional cloud fallback** — Groq free tier via `LLM_PROVIDER=groq`
- **Socratic dialogue** — probing questions, not spoon-feeding
- **CAPS-aligned** content across 6 chemistry topics
- **JigSpace deep links** — `?topic=stoichiometry&jigId=LwIrKhDnrMb`
- **KaTeX math rendering** in chat
- **Voice input** via Web Speech API (en-ZA)
- **Progress tracking** — local storage, badges, streaks
- **Teacher export** — CSV, JSON, Print/PDF
- **POPIA-friendly** — no server-side learner profiles

## Quick Start (Zero Cost)

### 1. Install Ollama

Download from [ollama.com](https://ollama.com) (Windows, Mac, Linux), then:

```bash
ollama pull llama3.2:3b
ollama serve
```

> Other models to try: `llama3.2`, `qwen2.5:7b`, `gemma2:9b`

### 2. Run the app

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 3. Verify Ollama is connected

```bash
curl http://localhost:3000/api/health/ollama
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `LLM_PROVIDER` | `ollama` | `ollama` (free local) or `groq` (free cloud tier) |
| `OLLAMA_BASE_URL` | `http://127.0.0.1:11434/api` | Ollama API endpoint |
| `OLLAMA_MODEL` | `llama3.2:3b` | Model name from `ollama list` |
| `GROQ_API_KEY` | — | Required only when `LLM_PROVIDER=groq` |
| `GROQ_MODEL` | `llama-3.1-8b-instant` | Groq model name |
| `RATE_LIMIT_PER_MINUTE` | `20` | API rate limit |

## Deploy to Vercel (Free Tier)

Vercel hobby hosting is free and works well for classroom pilots. **Note:** Vercel serverless functions cannot reach `localhost` — choose one of these options:

| Scenario | Setup |
|----------|-------|
| **Classroom demo (teacher laptop)** | Run `npm run dev` locally with Ollama — no Vercel needed |
| **Vercel preview + local Ollama** | Expose Ollama via [ngrok](https://ngrok.com): `ngrok http 11434`, set `OLLAMA_BASE_URL=https://xxx.ngrok-free.app/api` in Vercel env |
| **Vercel production (cloud)** | Set `LLM_PROVIDER=groq` and `GROQ_API_KEY` (free tier at console.groq.com) |

### Vercel deployment steps

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com) (free hobby tier)
3. Set environment variables (`LLM_PROVIDER`, `OLLAMA_BASE_URL` or `GROQ_API_KEY`)
4. Deploy — iframe embedding for `*.jig.space` is pre-configured

## JigSpace Integration

Add a **Launch Grader** button or web link in your Jig:

| Jig | Grader URL |
|-----|------------|
| Quantitative Chemistry (`Xh4BxI4n4Kb`) | `/chat?topic=mole-concept&jigId=Xh4BxI4n4Kb` |
| Stoichiometry (`LwIrKhDnrMb`) | `/chat?topic=stoichiometry&jigId=LwIrKhDnrMb` |

### URL Parameters

| Param | Description |
|-------|-------------|
| `topic` | `mole-concept`, `stoichiometry`, `concentration`, etc. |
| `jigId` | JigSpace jig ID for AR context |
| `mode` | `formative-quiz`, `open-ended`, `conceptual-depth`, `error-diagnosis` |

## Project Structure

```
src/
├── app/api/
│   ├── chat/           # Streaming Socratic tutor (AI SDK)
│   └── health/ollama/  # Ollama connectivity check
├── lib/ai/             # Provider switching, message building
├── lib/content/        # Topics, question bank, glossary
├── lib/socratic/       # CAPS prompts, misconception detection
└── components/         # Chat UI with streaming support
```

## Switching Providers

```bash
# Local Ollama (default, free)
LLM_PROVIDER=ollama
OLLAMA_MODEL=llama3.2:3b

# Groq free tier (for Vercel without ngrok)
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_...
```

## Performance Tips

- **3B model** runs well on classroom laptops without a GPU
- Use a **GPU** or quantized models for faster responses
- For better reasoning, try `qwen2.5:7b` or `llama3.1:70b` if hardware allows
- Refine prompts in `src/lib/socratic/prompts.ts` while testing locally at zero cost

## Phase 2 Roadmap

- Image upload for learner workings
- Teacher dashboard (Supabase)
- PWA offline mode
- Multi-language (English + Afrikaans, isiZulu)
- LMS integration

## License

Private — educational use.
