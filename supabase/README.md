# Supabase

1. Create a project at https://supabase.com
2. Copy project URL + anon key into `.env` and `apps/mobile/.env`
3. Paste `migrations/20260322120000_init.sql` into the SQL editor and run
4. Generate and run seed:

```bash
npm run generate:seed --workspace=@hoopcraft/shared
# then run supabase/seed.sql in the SQL editor
```

Auth is hosted Supabase Auth (email/password). Media exports will use an S3-compatible bucket later — see root `.env.example`.
