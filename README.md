# Andika Dayu — Portfolio

Source for [andikadayu.my.id](https://andikadayu.my.id), the portfolio of Muhammad Andika Dayu Anglita Putra, a full stack developer in Malang, Indonesia.

It is a static single-page site with five sections: About, Skills, Experience, Projects and Contact.

## Features

- Light and dark themes that follow the system preference and remember a manual choice
- Responsive layout, keyboard-operable controls and reduced-motion support
- Interactive microservices diagram and per-project architecture schematics, drawn as inline SVG
- Self-hosted fonts
- Search metadata: Open Graph tags, JSON-LD, sitemap and robots.txt

## Tech stack

| Layer | Technology |
|---|---|
| Build | Vite 7 |
| UI | React 19, TypeScript 5.9 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion 12 |
| Fonts | Schibsted Grotesk, JetBrains Mono (Fontsource) |

## Getting started

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/andikadayu/my-portfolio.git
cd my-portfolio
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks, then builds to `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

```
index.html          Page shell, SEO metadata, theme script
public/             Icons, share image, manifest, robots.txt, sitemap.xml
src/App.tsx         Section order
src/index.css       Tailwind import and design tokens
src/components/     One folder per section, plus shared icons
```

Content is hardcoded in each section's component. [CLAUDE.md](CLAUDE.md) maps each piece of content to its file and lists the code conventions. See [DESIGN.md](DESIGN.md) for the visual system and [PRODUCT.md](PRODUCT.md) for the audience and content rules.

## Deployment

The site is hosted on Vercel, which builds a preview for each pull request. `npm run build` writes plain static files to `dist/`.

Security headers are set in `vercel.json` and apply only on Vercel. On another host, configure the same headers there. The Content-Security-Policy allows the inline theme script in `index.html` by hash, so editing that script means updating the hash.

## Contact

- Email: [dikapolk@gmail.com](mailto:dikapolk@gmail.com)
- Telegram: [@andikadayu](https://t.me/andikadayu)
- LinkedIn: [Muhammad Andika Dayu Anglita Putra](https://www.linkedin.com/in/muhammad-andika-dayu-anglita-putra-796838142/)
- GitHub: [andikadayu](https://github.com/andikadayu) (personal), [andikaventuro](https://github.com/andikaventuro) (work)
