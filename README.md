# Malek Belgacem — Portfolio

A modern, responsive and multilingual (English / French / German) personal portfolio, built with **React 19 + TypeScript + Tailwind CSS v4 + Vite**.

All content comes from Malek's CV: profile, experience, projects, skills, education and certifications.

## Features

- Sections: Home, About, Skills, Projects, Experience, Education & Certifications, Contact
- **Instant language switcher** (EN / FR / DE) in the navigation bar, with no reload. English is the default. The visitor's choice is remembered, and `<html lang>`, the page title and the meta description update with it.
- **Download CV**: English CV for EN/DE, French CV for FR (`public/cv/`)
- Sticky navigation that highlights the active section, plus a mobile menu (closes with Escape)
- Project gallery with filters (Backend / AI / Web / Embedded) and hover animations
- Vertical experience timeline
- Contact form with validation. Sending opens the visitor's email app with the message pre-filled, so no backend is needed. There is also a copy-email button.
- Accessibility: skip link, semantic landmarks, labelled controls, visible focus, `prefers-reduced-motion` support
- SEO: meta description, Open Graph tags, JSON-LD `Person` structured data, `robots.txt`

## Run locally

Requires **Node.js 20+**.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # production build in dist/
npm run preview    # serve the production build locally
npm run typecheck  # TypeScript check
```

## Project structure

```
public/
  cv/                     CV files offered by the "Download CV" buttons
  favicon.svg, robots.txt
src/
  components/             One component per section (Hero, About, Skills, Projects, …)
    ui/                   Reusable building blocks (Section, ButtonLink, Reveal, TechChip, Flag)
  data/
    profile.ts            Name, email, links, photo and CV files
    portfolio.ts          Skills, projects, experience, degrees and certifications (no text)
    techIcons.ts          Icon for each technology
  i18n/
    en.ts, fr.ts, de.ts   Every visible sentence, per language
    types.ts              The shape all three languages must follow
    LanguageContext.tsx   Language state + useLanguage() hook
  hooks/                  useInView (scroll animations), useActiveSection (navbar)
  index.css               Tailwind import, pink & white theme, animations
```

## Customizing

- **Profile photo:** put your picture in `public/` (for example `public/profile.jpg`) and set `photo: 'profile.jpg'` in `src/data/profile.ts`. Until then, an elegant "MB" monogram is shown.
- **Project links:** add `repo: 'https://github.com/...'` and/or `demo: 'https://...'` to a project in `src/data/portfolio.ts`. The "GitHub repository" and "Live demo" buttons appear automatically.
- **Text:** edit `src/i18n/en.ts`, `fr.ts` and `de.ts`. TypeScript flags any language that is missing a key.
- **German CV:** add `public/cv/Malek_Belgacem_CV_DE.pdf` and point `cvByLang.de` to it in `src/data/profile.ts`.
- **Colors:** change the `--color-blush-*` and `--color-ink-*` values in `src/index.css`.

## Deploy

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

Every push to the main branch redeploys the site.

Or, from the command line: `npx vercel` (first time), then `npx vercel --prod`.

### Netlify

Build command `npm run build`, publish directory `dist`.

### GitHub Pages

Set `base: '/<repository-name>/'` in `vite.config.ts`, run `npm run build`, then publish the `dist/` folder (for example with the `gh-pages` package or a GitHub Actions workflow). All asset links use `import.meta.env.BASE_URL`, so they keep working under a sub-path.
