# CLAUDE.md — AI Assistant Guide for andikadayu/my-portfolio

Personal portfolio of **Muhammad Andika Dayu Anglita Putra**, a backend and full-stack developer in Malang, Indonesia. It is a static, single-page scroll site: no router, server, database, API or CMS.

- **Live URL:** https://andikadayu.my.id
- **Stack:** Vite 7, React 19, TypeScript 5.9, Tailwind CSS 4, Framer Motion 12
- **Deploy artifact:** `dist/` (static files). Vercel hosts the site; `vercel.json` sets its response headers. There is no CI configuration in this repo.

`package.json` is the source of truth for versions. Related docs: `PRODUCT.md` (audience, content rules), `DESIGN.md` (visual system), `AGENTS.md` (the same ground as this file, for other agents; keep the two consistent).

---

## Commands

```bash
npm ci           # Install the locked dependencies
npm run dev      # Vite dev server with HMR
npm run build    # tsc --noEmit, then vite build → dist/
npm run preview  # Serve dist/ locally
npm audit        # Check dependencies for known vulnerabilities
```

There is no test suite and no linter. **`npm run build` is the verification gate**; also check visual changes in a browser, in both themes and at mobile width.

Vite 7 needs Node.js 20.19+ or 22.12+.

---

## Structure

```
index.html                  # Page shell: SEO meta, Open Graph, JSON-LD, theme script
vercel.json                 # Security headers for the Vercel deployment
vite.config.ts              # React + Tailwind plugins, @ alias
tsconfig.json               # Strict TypeScript, @ alias
public/                     # Copied to dist/ as is: robots.txt, sitemap.xml, manifest.json
src/
├── main.tsx                # Loads fonts and index.css, mounts <App/>
├── App.tsx                 # Section order, MotionConfig
├── index.css               # Tailwind import, theme tokens, shared classes
└── components/
    ├── icons.tsx           # Shared inline SVG icons
    ├── navigation/index.tsx
    ├── about/index.tsx
    ├── skills/index.tsx
    ├── experience/index.tsx
    ├── projects/index.tsx
    └── contact/index.tsx   # Also the page footer
```

---

## Where content lives

All copy is hardcoded, mostly in typed or inferred `const` arrays at the top of each component. Read the array before editing; its shape is defined there.

| Content | Location |
|---|---|
| Hero copy, CTAs | JSX in `src/components/about/index.tsx` |
| Roles, stats, profile table, topology diagram | `roles`, `stats`, `profileRows`, `nodeSpecs` in `src/components/about/index.tsx` |
| Skills | `skillLayers` in `src/components/skills/index.tsx` |
| Work history | `experiences` in `src/components/experience/index.tsx` |
| Projects | `projects` in `src/components/projects/index.tsx` |
| Contact and social links | `contactMethods`, `socialLinks` in `src/components/contact/index.tsx` |
| Navigation links | `navLinks` in `src/components/navigation/index.tsx` |
| SEO meta, Open Graph, JSON-LD | `index.html` |
| Crawler files, PWA manifest | `public/` |

Some facts appear in several places. When the job title, employer, years of experience or a contact link changes, check the components, `index.html`, `public/manifest.json` and `README.md`. When a section `id` changes, update `navLinks` and `public/sitemap.xml`.

Do not invent project URLs, metrics, clients or testimonials (see `PRODUCT.md`).

---

## Conventions

### Components
- One folder per section, one self-contained default export, assembled in `src/App.tsx`.
- Import from `src/` with `@/*`. The alias is defined in both `vite.config.ts` and `tsconfig.json`; keep them in sync.
- This is not Next.js: do not add `"use client"`, `next/*` imports, a metadata API or middleware.

### Styling
- Tailwind 4 is configured in CSS. There is no `tailwind.config` or PostCSS config; add theme values to `@theme` in `src/index.css`.
- Use the semantic variables, for example `bg-[var(--bg-card)]` or `text-[var(--text-muted)]`, rather than hex values. They are defined in `:root` and overridden in `.dark`.
- Use `--accent-text` for accent-coloured text and `--text-on-accent` for text on accent surfaces. The pairs were chosen for WCAG AA contrast.
- Shared classes: `.spec-panel`, `.spec-nav`, `.font-mono-code`, `.pulse-soft`.
- Tailwind scans the whole repo for class names, Markdown included, so a docs edit can slightly change the generated CSS.
- Read `DESIGN.md` before changing the look: hairline borders, 2px radius, matte surfaces.

### Light and dark themes
- Both themes are supported, so every change must work in both.
- The inline script in the `<head>` of `index.html` sets `.dark` on `<html>` before first paint, from `localStorage.theme` or else the system preference. Keep it inline and in `<head>`, or the page flashes the wrong theme.
- The toggle in `navigation/index.tsx` writes `localStorage.theme`.

### Fonts and icons
- Schibsted Grotesk and JetBrains Mono are self-hosted through `@fontsource-variable/*`, imported in `src/main.tsx`.
- Icons are inline SVG using `currentColor`. Reuse `src/components/icons.tsx`; do not add emoji or an icon library.

### Animation and accessibility
- Use Framer Motion. Scroll reveals use `whileInView` with `viewport={{ once: true }}`.
- Cubic-bezier `ease` arrays inside a `Variants` object need `as const`, or type-checking fails.
- Respect reduced motion. `MotionConfig reducedMotion="user"` covers transforms only; guard timers and looping animations with `useReducedMotion()`, and CSS animations with a media query.
- Keep interactive SVG elements usable by keyboard, as in the topology diagram in `about/index.tsx`.

---

## Security

- HTTP security headers, including the CSP, live in `vercel.json`. They apply only on Vercel, not in `npm run dev` or `npm run preview`, so check CSP-sensitive changes on a preview deployment.
- The CSP allows the inline theme script in `index.html` by SHA-256 hash. **Any edit to that script, whitespace included, needs a new hash** in `vercel.json`, or the saved theme silently stops loading.
- A new external image, script, font or API host must be added to the matching CSP directive. `AGENTS.md` explains each exception.
- Everything in `src/`, `public/` and any `VITE_*` variable is public. Never put secrets there.
- Links with `target="_blank"` keep `rel="noopener noreferrer"`.

---

## Known gaps

- `index.html` references `/favicon.ico` and `/apple-touch-icon.png`, and `public/manifest.json` references two icon PNGs. None of these files exist.
- `src/fonts/Geist*.woff` are unused text placeholders, and `command.md` is a log from the original Next.js build. Neither describes the current app.

---

## Commit messages

Conventional Commits with an emoji prefix:

```
✨ feat: <description>
🐛 fix: <description>
🔧 chore: <description>
build(deps): <description>
```
