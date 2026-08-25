<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# about_myself

An AI chat interface ("Casey") that answers visitor questions about Luis Felipe Velázquez, backed by a RAG pipeline over `assets/data/phill-context-en.md`.

Repo layout: this directory (`frontend/`) is a Next.js app; its sibling `../backend` is a Python/FastAPI service. They are two separate projects — `frontend/` has its own git repo, `backend/` does not.

## Frontend (this directory)

Next.js (App Router) chat UI, structured as MVVM:

- **Model** — `src/models/message.ts` (`ChatMessage`, request/response shapes).
- **View** — `src/components/`: `ChatHeader`, `ChatFooter`, `ChatInput`, `SendButton`, `MessageViewer`.
- **ViewModel** — `src/hooks/useChat.ts`: owns message state, input state, and submission. Fires on Enter or send-button click, and is a no-op when the input is empty or a request is already in flight.
- **Service** — `src/services/chatService.ts`: posts `{ message, history, userReference }` to `/api/chat`.
- `src/lib/userReference.ts` — stable per-browser UUID (localStorage), sent with every request so the backend can rate-limit a single user and cap Groq token spend.
- `src/app/api/chat/route.ts` — thin proxy: forwards the request body to the FastAPI backend (`BACKEND_CHAT_URL`, default `http://localhost:8000/api/chat`) and relays its response. Groq is only ever called server-side, from the backend.

Layout/components reference: `assets/mocks/chat_ui.png`.

## Backend (`../backend`)

FastAPI service implementing RAG over `assets/data/phill-context-en.md`:

- `app/rag.py` — splits the context file into chunks by section; `get_embedding()` builds a deterministic vector via signed feature-hashing (numpy + hashlib, no external embedding model); `retrieve()` ranks chunks by cosine similarity for the query.
- `app/groq_client.py` — sends the system prompt (persona + retrieved chunks + agent instructions) plus trimmed history and the new message to Groq's chat completions.
- `app/main.py` — `POST /api/chat`: validates input, applies a per-`userReference` in-memory rate limit (`app/rate_limit.py`), builds the RAG prompt, calls Groq, returns `{"message": ...}`.
- Config via `backend/.env` (see `backend/.env.example`): `GROQ_API_KEY`, `GROQ_MODEL`, `ALLOWED_ORIGINS`, history/rate-limit tuning.

## Running locally

```bash
# backend (port 8000)
cd backend
cp .env.example .env   # fill in GROQ_API_KEY
./.venv/bin/uvicorn app.main:app --reload --port 8000

# frontend (port 3000)
cd frontend
npm run dev
```

If the backend runs on a different host/port, set `BACKEND_CHAT_URL` in `frontend/.env.local` (see `.env.local.example`).
