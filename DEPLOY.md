# Deploy to Vercel with Groq (Production)

Use this guide for classroom pilots. **Groq** runs the AI in the cloud (free tier) so learners can use the app from any device without your laptop.

Local development can still use **Ollama** (`LLM_PROVIDER=ollama` in `.env.local`).

---

## Part 1 — Get a Groq API key (5 minutes)

1. Go to [console.groq.com](https://console.groq.com) and create a free account.
2. Open **API Keys** → **Create API Key**.
3. Copy the key (starts with `gsk_`). Store it safely — you won't see it again.

Free tier is generous for classroom testing (fast Llama models).

---

## Part 2 — Test Groq locally (optional but recommended)

Create or edit `.env.local`:

```env
LLM_PROVIDER=groq
GROQ_API_KEY=gsk_your_actual_key_here
GROQ_MODEL=llama-3.1-8b-instant
NEXT_PUBLIC_CHAT_TIMEOUT_MS=120000
RATE_LIMIT_PER_MINUTE=20
```

Restart the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — status should say **Cloud tutor (Groq) ready**. Send a chat message; replies should be **much faster** than Ollama.

To switch back to local Ollama for dev:

```env
LLM_PROVIDER=ollama
OLLAMA_MODEL=llama3.2:3b
```

---

## Part 3 — Push code to GitHub

From the project folder:

```bash
git init
git add .
git commit -m "Initial commit: AR AI Grader MVP"
```

Create a new repository on [github.com/new](https://github.com/new) (empty, no README).

```bash
git remote add origin https://github.com/YOUR_USERNAME/ar-ai-grader.git
git branch -M main
git push -u origin main
```

> **Never commit** `.env.local` — it is in `.gitignore`.

---

## Part 4 — Deploy on Vercel (10 minutes)

1. Go to [vercel.com](https://vercel.com) → sign in with GitHub.
2. **Add New Project** → import your `ar-ai-grader` repository.
3. Framework: **Next.js** (auto-detected). Click **Deploy** once env vars are set (step 4).

### Environment variables (Vercel → Project → Settings → Environment Variables)

Add these for **Production**, **Preview**, and **Development**:

| Name | Value |
|------|--------|
| `LLM_PROVIDER` | `groq` |
| `GROQ_API_KEY` | `gsk_...` (your Groq key) |
| `GROQ_MODEL` | `llama-3.1-8b-instant` |
| `NEXT_PUBLIC_CHAT_TIMEOUT_MS` | `120000` |
| `RATE_LIMIT_PER_MINUTE` | `20` |

Do **not** set `OLLAMA_*` on Vercel unless you use ngrok to your PC (advanced).

4. Redeploy if you added env vars after the first deploy: **Deployments** → ⋯ → **Redeploy**.

Your app will be at: `https://your-project-name.vercel.app`

---

## Part 5 — Link JigSpace

Add **Launch Grader** web links or buttons in your Jigs:

| Jig | URL |
|-----|-----|
| Quantitative Chemistry | `https://YOUR-APP.vercel.app/chat?topic=mole-concept&jigId=Xh4BxI4n4Kb` |
| Stoichiometry | `https://YOUR-APP.vercel.app/chat?topic=stoichiometry&jigId=LwIrKhDnrMb` |

Test on a phone before class.

---

## Part 6 — After deploy (iterating)

Every `git push` to `main` triggers a new Vercel deployment automatically.

- Change prompts → edit `src/lib/socratic/prompts.ts` → push
- Change UI → push
- Rotate API key → update `GROQ_API_KEY` in Vercel settings → redeploy

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| "GROQ_API_KEY is required" | Add env vars in Vercel; redeploy |
| Chat works locally but not on Vercel | Check Vercel env uses `LLM_PROVIDER=groq` |
| 429 Too many requests | Lower classroom concurrency or increase `RATE_LIMIT_PER_MINUTE` |
| Still want free local AI | Keep Ollama for dev; Groq only on Vercel |

---

## Cost summary

| Service | Classroom pilot |
|---------|-----------------|
| Vercel hobby | Free |
| Groq free tier | Free (with rate limits) |
| Ollama (local dev) | Free |
