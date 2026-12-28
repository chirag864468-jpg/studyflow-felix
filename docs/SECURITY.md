# Security baseline

- Never expose service-role keys, AI API keys, or signing secrets in frontend code.
- Never commit `.env` files.
- Enable RLS for every user-owned Supabase table.
- Validate all request bodies and parameters with shared Zod schemas.
- Use an explicit tool registry. No arbitrary command execution or general-purpose shell endpoint.
- Local companion binds to `127.0.0.1` only in this phase.
- Add authentication, pairing, short-lived tokens, origin checks, rate limits, and audit logs before enabling local tools.
- Require explicit user approval for destructive, external, or sensitive actions.
- Treat file content and web content as untrusted input.
