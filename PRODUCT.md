# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, engineering managers, and prospective remote clients evaluating Muhammad Andika Dayu Anglita Putra (Andika Dayu) for Backend Developer, Microservices Architect, API Engineer, or Full-Stack Developer roles and technical engagements.

## Product Purpose

A personal portfolio website (`https://andikadayu.my.id`) that communicates Andika Dayu's engineering background, technical stack, work history, and shipped projects clearly so evaluators can assess fit and initiate contact.

## Positioning

Hands-on backend and full-stack engineer based in Malang, Indonesia (open to remote work worldwide) with 3+ years of production experience across high-throughput microservices (Go, C# .NET, gRPC, RabbitMQ, Redis, MongoDB) and modern web admin interfaces (React, Next.js, TypeScript), alongside earlier mobile, desktop, and IoT/embedded work.

## Operating Context

Single-page static web application (Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion) deployed as static files (`dist/`). Visitors scan capabilities, inspect work history and project summaries, and reach out via email (`dikapolk@gmail.com`), Telegram (`@andikadayu`), GitHub (`andikadayu` personal, `andikaventuro` work), or LinkedIn.

## Capabilities and Constraints

- Single-page scroll site with section navigation (`about`, `skills`, `experience`, `projects`, `contact`); no backend API, CMS, or authentication.
- Must support both light and dark modes with the FOUC-prevention script in `index.html`.
- Preserve existing SEO metadata, Open Graph tags, JSON-LD Person schema in `index.html`, and static `public/robots.txt` / `public/sitemap.xml`.
- Icons must use inline SVG only (no emoji, no external icon library).
- Verification gate: `npm run build` (`tsc --noEmit && vite build`).

## Brand Commitments

- Owner name: Muhammad Andika Dayu Anglita Putra (Andika Dayu).
- Direct, factual engineering voice; English copy.

## Evidence on Hand

- Experience timeline (`src/components/experience/index.tsx`): PT Venturo Pro Indonesia (Full Stack Developer, Oct 2022 – Present), CV Global Solusindo (Full Stack Developer, Jul 2021 – Feb 2022), PT Internusa Cipta Solusi Perdana (Software Intern, Jun 2019 – Jun 2020).
- Six project summaries (`src/components/projects/index.tsx`): Warehouse Management System, Enterprise Admin Dashboard, Microservices API Platform, Mobile & Desktop Suite, IoT & Embedded Systems, Web Crawling & Data Pipeline. Note: project `link` fields are currently `#` (no live URLs or project screenshots exist in `public/`); do not fabricate live URLs, metrics, or testimonials.
- Stats (`src/components/about/index.tsx`): `3+` Years Experience, `20+` Technologies Mastered, `10+` Projects Shipped.
- Contact & social links (`src/components/contact/index.tsx`): `dikapolk@gmail.com`, `https://t.me/andikadayu`, `https://github.com/andikadayu`, `https://github.com/andikaventuro`, LinkedIn profile.

## Product Principles

- Lead with engineering substance: make backend/microservices depth, core stack, and production experience immediately scannable.
- Keep every claim truthful to the confirmed record—never invent project URLs, client logos, or unverified metrics.
- Make contacting Andika effortless from both the top of the page and the contact section.
- Ensure crisp readability and full functionality across desktop and mobile viewports in both light and dark modes.
