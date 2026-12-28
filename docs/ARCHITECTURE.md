# FELIX Architecture

## Design principles
1. One product identity across browser, laptop companion, and future robot.
2. Thin frontend; trusted decisions and provider secrets stay on backend.
3. Shared contracts validate data crossing service boundaries.
4. Least privilege: tools are registered individually and permissions are checked before execution.
5. Robot hardware is an adapter, not a rewrite of the assistant core.

## Components
- Frontend: React + TypeScript + Vite + PWA.
- Backend: Express API boundary.
- Shared: Zod schemas and common types.
- Data: Supabase Postgres/Auth with RLS.
- Local companion: loopback-only service, disabled tools by default.
- Future AI provider: backend adapter interface.
- Future robot adapter: maps assistant events to robot I/O.

## Request flow
Browser/PWA -> FELIX API -> authentication + authorization -> feature service -> Supabase / AI provider / registered tool.

Local automation must additionally require a paired device session, allowlisted operation, user approval where appropriate, and an audit event.
