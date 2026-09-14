# Prompt Roulette

Mobile-first Progressive Web App for party prompt challenges. Casual and Competitive modes, local IndexedDB prompt packages, and a free Core pack with ~150 prompts.

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Zustand game state
- Dexie (IndexedDB) prompt package DB + session resume
- vite-plugin-pwa
- Vitest

## Scripts

```bash
npm install
npm run dev
npm run build
npm test
```

## Play

1. Open the app (phone-width viewport recommended).
2. **Quick Play** jumps into Casual / 10 rounds / all categories.
3. Or **Start Game** for full setup (mode, rounds, intensity, timers, voting, skips).
4. Add 3–10 players, pick categories, spin the roulette.

## Notes

- No auth; everything is local-only.
- Settings → Prompt Packages to enable/disable packs and categories.
- The Hollywood-themed zip in the repo is unused by design.
