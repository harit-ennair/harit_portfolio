# Harit Ennair — Portfolio

A responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion for React, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build` and then `npm start`.

## Customize

- `data/portfolio.ts` contains the profile links, navigation, experience, project descriptions, skills, and education.
- `data/case-studies.ts` contains the text of each project page (`/work/<slug>/`). Its keys match the `slug` values in `data/portfolio.ts`.
- `app/page.tsx` contains the page sections.
- `app/globals.css` contains the visual system and responsive styles.
- `components/` contains the mobile menu and motion wrapper.
- `app/layout.tsx` contains the page title, description, and Open Graph metadata. The share image is `public/og.png`.
- `lib/site.ts` contains the public address, used for canonical links and the sitemap. For a custom domain, set `NEXT_PUBLIC_SITE_URL` and an empty `NEXT_PUBLIC_BASE_PATH` at build time.
- `assets/` keeps the original photos. They are not deployed.

To add a CV download, put a PDF you are comfortable sharing publicly in `public/` (for example, `public/harit-ennair-cv.pdf`) and set `cv: "/harit-ennair-cv.pdf"` in `data/portfolio.ts`. The download links then appear in the hero and contact sections. Anything in `public/` is publicly accessible when deployed.
