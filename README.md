# HoopCraft

Interactive basketball playbook for learning actions, sets, and terminology — animated court diagrams, quizzes, and mastery tracking.

## Stack

| Layer | Tech |
| --- | --- |
| Mobile | React Native (Expo), React Query, Reanimated + SVG court |
| API | Node.js + TypeScript (Fastify) |
| Auth / DB | Supabase (hosted Auth + Postgres) |
| Media (later) | S3-compatible bucket for exports |

## Monorepo

```
apps/mobile        Expo React Native client
apps/api           Fastify API (progress, quiz scoring, health)
packages/shared    Play catalog (108 actions), types, quiz helpers
supabase/          SQL migrations + seed
```

## Quick start

```bash
# Install all packages
npm run install:all

# Optional: copy env templates
cp .env.example .env
cp apps/mobile/.env.example apps/mobile/.env

# Apply Supabase schema + seed (when ready)
# See supabase/README.md

# Terminal 1 — API
npm run api

# Terminal 2 — Mobile
npm run mobile
```

Scan the Expo QR code with Expo Go, or press `a` / `i` / `w` in the terminal.

Without Supabase keys, the app runs fully offline with the bundled 108-play catalog and local progress.

## Product modes

- **Home** — brand chalkboard + featured animated play
- **Library** — search/filter all actions by family
- **Learn** — frame-by-frame animated half-court with definitions + coach tips
- **Call It** — quiz: identify the action from the live diagram
- **Progress** — mastery + category coverage (local or synced)

## License note

Play names and coaching definitions are educational reconstructions inspired by common basketball terminology. Diagrams are original interactive recreations for learning — not a redistribution of third-party PDFs.
