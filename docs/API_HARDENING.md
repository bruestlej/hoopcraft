# API CORS & hardening

## CORS (`API_CORS_ORIGIN`)

Native Expo / store builds usually send **no** `Origin` header — those requests are always allowed.

Browser clients (Expo web) must be on the allowlist:

```bash
# Comma-separated exact origins (no wildcards)
API_CORS_ORIGIN=http://localhost:8081,http://127.0.0.1:8081,http://localhost:19006,http://127.0.0.1:19006
```

- `*` or unset → allow any browser origin (local convenience only; production warns)
- Add your LAN Expo URL if you open web on another device, e.g. `http://10.0.0.74:8081`

## Other hardening

| Control | Behavior |
| --- | --- |
| Body size | `API_BODY_LIMIT` (default 64 KiB) |
| Methods | GET, POST, DELETE, OPTIONS only |
| Headers | Authorization, Content-Type |
| JWT | Bearer required for private routes; `JWT_AUDIENCE` must match (default `authenticated`) |
| Errors | Zod → 400 without dumping full schema; 500s hide internals |
| Response headers | `nosniff`, `DENY` framing, `no-store`, referrer/permissions locked down |

## Vercel

Set `API_CORS_ORIGIN` on the `hoopcraft-api` project (Production / Preview / Development), then redeploy.
