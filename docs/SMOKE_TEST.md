# Step 6 — On-device smoke test

Target: physical phone (Expo Go or TestFlight / internal APK), signed in, against **hosted** API (`EXPO_PUBLIC_API_URL=https://hoopcraft-api.vercel.app`).

## Before you start

- [ ] Phone and computer on same Wi‑Fi if using Expo Go + LAN
- [ ] `apps/mobile/.env` has Supabase URL/anon key + hosted API URL
- [ ] Dev server: `npm run mobile` (or open latest TestFlight / Play internal build)

## Path (do in order)

1. **Launch** — Home loads; Tonight’s chalkboard / featured play animates
2. **Account** — Sign in (or create account). Confirm email shows on Account screen
3. **Library** — Search a play (e.g. “pick”); open one result
4. **Learn** — Play animation, scrub frames, read definition / coach tip
5. **Call It** — Start a round; answer at least 2 questions (one right, one wrong if you can)
6. **Progress** — Mastery / coverage updates after Learn + Call It; reflects signed-in sync (not only local)
7. **Legal** — Settings → Privacy policy + Account deletion open https://hoopcraft-legal.vercel.app/…
8. **Sign out / study offline / sign in** — After sign-out, Progress can still show prior numbers (local cache). Study more while signed out, then sign in: studied count must **keep** the offline gains (merge + sync), not snap back to the old cloud total.

## Optional (store readiness)

- [ ] Account → Delete account on a **throwaway** test user (not your main account)
- [ ] Confirm privacy page contact shows `jrbruestle@gmail.com`

## Backend preflight (agent / laptop)

```text
GET https://hoopcraft-api.vercel.app/health     → ok, plays: 108, supabase: true
GET https://hoopcraft-api.vercel.app/plays      → items length 108
GET https://hoopcraft-api.vercel.app/quiz/round → questions array
```
