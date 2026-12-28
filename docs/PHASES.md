# Development phases

- Phase 1: foundation, PWA shell, API health route, shared contracts, database schema, security documentation.
- Phase 2: AI provider adapter, authenticated chat, streaming responses, conversation persistence.
- Phase 3: speech input/output with text fallback and clear browser compatibility handling.
- Phase 4: paired local agent, narrow allowlisted file operations, approval prompts, activity audit.
- Phase 5: document/image understanding, research workflows, coding assistance.
- Phase 6: deployment, monitoring, backup/recovery, production security review.
- Later: robot adapter and hardware integration.

## Phase 2 — Local assistant (implemented foundation)
- A local-only chat endpoint stores up to 300 recent messages in `backend/data/chat-history.json`.
- Explicit notes are stored in `backend/data/memory.json` using `/remember`, `/memory`, and `/clear-memory`.
- The frontend exposes chat, history, and clear-history controls.
- This is rule-based local behavior, not a generative model. No external AI provider, API key, or billing is used.
