# Supabase

## Project setup

1. Create a project at https://supabase.com
2. Copy project URL + anon key into `.env` and `apps/mobile/.env`
3. Paste `migrations/20260322120000_init.sql` into the SQL editor and run
4. Generate and run seed:

```bash
npm run generate:seed
# then run supabase/seed.sql in the SQL editor
```

Auth is hosted Supabase Auth (email/password). Media exports will use an S3-compatible bucket later — see root `.env.example`.

## Auth URL configuration (required for mobile)

Open **Authentication → URL Configuration** for project `hoopcraft`:

https://supabase.com/dashboard/project/wwcksqdcdkmtiojmqqym/auth/url-configuration

| Setting | Value |
| --- | --- |
| Site URL | `hoopcraft://auth/callback` |
| Additional Redirect URLs | `hoopcraft://**` |
| | `exp://**` |
| | `http://localhost:8081/**` |
| | `https://hoopcraft-api.vercel.app/**` |

### Email confirmation

For local / early launch, disable **Confirm email** under:

https://supabase.com/dashboard/project/wwcksqdcdkmtiojmqqym/auth/providers

(Email provider → untick **Confirm email**) so signup returns a session immediately.

When you re-enable confirmation later, the app already shows “check your email” and handles the `hoopcraft://auth/callback` deep link.
