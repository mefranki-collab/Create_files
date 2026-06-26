# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **Figma Make export**: a single static, client-side React + Vite SPA
("Design Hollywood Themed Background"). It renders one decorative, animated full-screen
"Golden Age of Hollywood" scene. There is **no backend, database, API, auth, or test suite** —
the entire app lives in `src/app/App.tsx`.

### Stack
- React 18 + TypeScript, bundled with **Vite 6** and **Tailwind CSS v4** (`@tailwindcss/vite`).
- Package manager: **pnpm** (declared via `pnpm-workspace.yaml` and the `pnpm` field in `package.json`). No lockfile is committed, so installs resolve fresh.

### Commands (see `package.json`)
- Dev server: `pnpm dev` — Vite serves on `http://localhost:5173`. Use `pnpm dev --host` to expose on the network interface.
- Build: `pnpm build` — outputs static assets to `dist/`.
- Preview built output: `pnpm exec vite preview`.
- Lint / test / typecheck: **none configured** (no ESLint, no test runner, no `tsconfig.json`). Verification is build + visual render only.

### Non-obvious caveats
- `pnpm install` prints a warning that build scripts for `@tailwindcss/oxide` and `esbuild`
  were ignored. This is **expected and harmless** — both ship prebuilt platform binaries via
  optional dependencies, so `pnpm dev` and `pnpm build` both work without approving those scripts.
  Do **not** rely on the interactive `pnpm approve-builds` in CI/agents.
- The web fonts (Cinzel, Playfair Display, IM Fell English) load from Google Fonts at runtime
  (`src/styles/fonts.css`). If the VM has no outbound network the page still renders correctly,
  just with serif fallbacks instead of the display fonts.
- `vite.config.ts` defines a `figma:asset/...` resolver pointing at `src/assets`, but the current
  `App.tsx` uses only inline SVGs, so no `src/assets` directory is required.
