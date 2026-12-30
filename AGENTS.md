# AGENTS.md — andikadayu/my-portfolio

Compact, verified guidance for OpenCode sessions. All prose docs are stale: **`CLAUDE.md`** describes the old Next.js app (middleware, App Router metadata); **`README.md`** lists Next 15.4.4 / React 19.1.0 — none match the code. Trust this file and the code. (CLAUDE.md's "Content Data Locations" table is the one part still accurate.)

## Stack (verified from package.json)
- **Vite 7 + React 19.2.4 + TypeScript 5.9**, plain SPA — no framework, no SSR.
- Tailwind CSS **v4** via `@tailwindcss/vite` (no `postcss.config`) + Framer Motion **12.38**.
- Single-page scroll site; all copy hardcoded in components (no CMS/API).
- Deploy artifact = `dist/` (pure static files).

## Commands
- `npm run dev` — Vite dev server. `npm run build` — `tsc --noEmit` type-check + `vite build`. `npm run preview` — serve `dist/`.
- **No test suite, no ESLint. Verification = `npm run build`.**

## Toolchain gotchas (easy to waste time on)
- **Tailwind v4 has no config file.** Everything lives in `src/index.css`: `@import "tailwindcss"`, `@custom-variant dark`, `@theme` palette scales (Precision Instrument Spec Sheet: `ivory`, `ink`, `signal`), and semantic CSS variables (`--bg-base`, `--bg-surface`, `--bg-card`, `--text-primary`, `--accent`, …) with `.dark` overrides. Style with those tokens/utilities, not hardcoded hex.
- **Design & product truth:** documented in `PRODUCT.md`, `DESIGN.md`, `.impeccable/config.json` (`buildPath: "code"`), and `.impeccable/surfaces/src-app-tsx.md`. Recent redesigns: hacker/terminal → GitHub-dark → professional → retro/vintage → Precision Instrument Spec Sheet. Re-read `src/index.css` and `DESIGN.md` before styling changes.
- **Fonts are self-hosted**: `@fontsource-variable/schibsted-grotesk` and `@fontsource-variable/jetbrains-mono`, imported in `src/main.tsx` and configured in `src/index.css`.
- **Dark AND light mode.** An inline script in `index.html` adds `.dark` to `<html>` before first paint (FOUC guard) from `localStorage.theme` / `prefers-color-scheme`; the toggle in `navigation/index.tsx` writes that key. Keep that script in `<head>`; write styles that work in both modes.
- **SEO lives in `index.html`** (title, meta, Open Graph, JSON-LD Person schema, google-site-verification) — there is no layout/metadata system anymore.
- **robots.txt / sitemap.xml are static files in `public/`** — edit them directly when sections change.
- **Security headers live in `vercel.json`** and apply only on Vercel, not in `npm run dev` or `npm run preview`. The CSP allows only what the site loads today:
  - `script-src` has no `'unsafe-inline'`. It allows the theme script in `index.html` by SHA-256 hash, so **any edit to that script, whitespace included, needs a new hash** in `vercel.json`. The browser console prints the expected hash when it blocks the script. If the hash is stale, the saved theme silently stops loading.
  - `style-src 'self'` works because React and Framer Motion set styles through the CSSOM. Injected `<style>` tags, such as Framer Motion's `mode="popLayout"`, would be blocked.
  - `font-src` needs `data:` because Vite inlines the smallest font subset into the CSS.
  - A new external image, script, font or API host must be added to the matching directive.
- Path alias `@/*` → `./src/*` (configured in both `vite.config.ts` and `tsconfig.json` — keep them in sync).

## Architecture
- Sections: `src/components/<section>/index.tsx` — `about`, `skills`, `experience`, `projects`, `contact`, `navigation`. Each is a self-contained default-export component with hardcoded data.
- `src/App.tsx` assembles sections in order (Navigation + About → Skills → Experience → Projects → Contact); `src/main.tsx` mounts `<App/>` into `#root`.
- `public/manifest.json` is PWA config; its icons (`icon-192x192.png` etc.) don't exist yet in `public/`.

## Conventions
- **Icons: inline SVG only, no emoji, no icon library.** Shared icons live in `src/components/icons.tsx` (stroke-based, `currentColor`). GitHub/LinkedIn brand marks are inline in `contact/index.tsx`. Reuse these for new icons; never reintroduce emoji.
- Animations use Framer Motion (`whileInView` + `viewport={{ once: true }}`, `staggerChildren`). Ease values inside `Variants` objects need `'as const'` or the build's type-check fails (Framer Motion 12 typing). The decorative `.pulse-soft` CSS keyframe in `src/index.css` is the only CSS animation.
- Commit style (from git history): Conventional Commits with emoji prefix — `✨ feat:`, `🐛 fix:`, `🔧 chore:`, `build(deps):`.

## Content edits
All copy is hardcoded per-section (see `CLAUDE.md` "Content Data Locations" for the file map — paths shifted from `src/app/components/…` to `src/components/…` after the Vite migration).
