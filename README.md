# StudyFlow × FELIX

A single combined workspace with StudyFlow's student productivity tools and FELIX's messaging/assistant experience.

## Local development

```bash
npm install
npm run dev
```

- FELIX workspace: `/`
- StudyFlow workspace: `/studyflow`

## Production deployment (Render)

The included `render.yaml` defines two free Render services in the same repository:

- `studyflow-felix-api` — Node/Express API
- `studyflow-felix` — Vite static frontend

The frontend is configured to call the API service. The API CORS origin is configured for the frontend URL. Render free web services may sleep when idle and their local filesystem is ephemeral; chat history stored in local files is therefore not guaranteed to survive restarts/redeploys. StudyFlow's local browser data remains browser-local unless Supabase is configured.

## Notes

- The assistant included here is the existing local/rule-based assistant, not a hosted generative-AI model.
- Supabase features require the appropriate public project URL and anon key to be configured in the app; never commit private service-role keys.
