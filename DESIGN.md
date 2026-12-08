# Design System — Precision Instrument Spec Sheet

<!-- impeccable:design-schema 1 -->

## Visual World

**Precision Instrument Spec Sheet** — inspired by Tektronix and Teenage Engineering technical datasheets. Matte instrument surfaces, 1px hairline grids (`border-radius: 2px`), tabular numbers, and inline SVG architectural schematics.

## Color Tokens (`src/index.css`)

| Token | Light Mode (Matte Ivory) | Dark Mode (Anodized Obsidian) | Role |
| --- | --- | --- | --- |
| `--bg-base` | `#f4f3ef` | `#111210` | Primary page canvas |
| `--bg-surface` | `#eceae3` | `#181916` | Secondary spec panels & alternating bands |
| `--bg-card` | `#faf9f6` | `#1c1d19` | Elevated spec rows and project cells |
| `--border` | `#d5d3cb` | `#2c2d28` | 1px hairline dividers and frames |
| `--border-strong` | `#141413` | `#eceae3` | Secondary CTA borders and schematic strokes |
| `--text-primary` | `#141413` | `#f2f0ea` | Headings and primary values |
| `--text-secondary` | `#3d3c38` | `#c5c2b8` | Body copy |
| `--text-muted` | `#6e6d68` | `#9c9b94` | Spec labels, metadata, and nav links |
| `--accent` | `#e04f26` | `#ff6b3d` | Signal-orange primary CTAs, active status, and highlights |
| `--accent-text` | `#a93818` | `#ff6b3d` | Accessible accent text on neutral surfaces |
| `--text-on-accent` | `#141413` | `#111210` | Text and selection foreground on accent surfaces |
| `--text-on-accent-hover` | `#ffffff` | `#111210` | Primary CTA label on its hover surface |

## Typography

- **Sans:** Self-hosted `Schibsted Grotesk Variable` (`@fontsource-variable/schibsted-grotesk`) for headings and body prose.
- **Mono:** Self-hosted `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`, `.font-mono-code`) for spec labels, navigation items, metrics (`.tabular-nums`), and SVG schematic node labels.

## Layout & Components

- **Container:** `max-w-7xl mx-auto` bounded by `border-x border-[var(--border)]`, with `border-b border-[var(--border)]` separating every section (`about`, `skills`, `experience`, `projects`, `contact`).
- **Hero (`src/components/about/index.tsx`):** `1.35fr / 0.65fr` split grid. Left side holds location/role ticker, `Muhammad Andika Dayu` display heading, positioning copy, primary/secondary CTAs, and 3-column metrics strip (`3+`, `20+`, `10+`). Right side holds the `System Profile` spec table and an animated inline SVG `Microservices Topology` schematic.
- **Skills (`src/components/skills/index.tsx`):** 4-layer System Stack Matrix (`LAYER 01`–`LAYER 04`) with hairline pointers connecting layer titles to monospace capability tags.
- **Experience (`src/components/experience/index.tsx`):** Expandable work-history ledger with a lit signal-orange top band and `ACTIVE` badge on the current role (`PT Venturo Pro Indonesia`).
- **Projects (`src/components/projects/index.tsx`):** 2-column hairline grid (`SYS-01`–`SYS-06`), each with a 1:1 inline SVG architectural call-out schematic.
- **Contact (`src/components/contact/index.tsx`):** 2-column direct-channel and social-profile matrix with `SPEC-2026` footer.

## Browser Surfaces

- `::selection` uses `var(--accent)` with `var(--text-on-accent)` text.
- `caret-color` uses `var(--accent)`; `:focus-visible` outlines use `var(--accent-text)`.
- Custom 6px scrollbar styled with `var(--bg-base)`, `var(--border)`, and `var(--accent)` hover state.
