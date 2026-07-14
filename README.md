# Kim Dexter Diano — Portfolio

A modern, responsive single-page portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Tech Stack

- **React 18** + **TypeScript** — component structure and type safety
- **Vite** — dev server and production bundler
- **Tailwind CSS** — utility-first styling with a custom dark, blue/purple design system
- **Framer Motion** — scroll reveals, page-load animation, nav transitions
- **Lucide React** — icon set

## Getting Started

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

The build output is written to `dist/`.

## Project Structure

```
src/
  components/       Section and UI components (Hero, About, Skills, Projects, ...)
  data/             Typed content (skills, projects, experience, education, contact)
  hooks/            useActiveSection — scroll-spy for nav highlighting
  index.css         Tailwind layers + design tokens (glass, buttons, cards)
  App.tsx           Page composition
tailwind.config.js  Color palette, fonts, animation keyframes
```

## Editing Content

All copy lives in `src/data/`, not hardcoded in components:

- `src/data/skills.ts` — technical skill categories
- `src/data/projects.ts` — featured projects
- `src/data/profile.ts` — experience, education, certifications, nav, contact info

Update these files to change site content without touching component code.

## Replacing the Resume

The **Download Resume** button links to `/public/resume.pdf`. A placeholder resume built from
the content in this portfolio is included — replace `public/resume.pdf` with your own file
(same filename) to update it.

### Regenerating the Placeholder Resume

If you want to regenerate the placeholder resume from the script, install Python and run:

```bash
pip install -r requirements.txt
python scripts/generate_resume.py
```

This writes `public/resume.pdf` and makes sure the `public` directory exists.

## Deployment

This is a static site after `npm run build` — deploy the `dist/` folder to any static host.

- **Vercel**: connect the repo and use build command `npm run build` with output directory `dist`. The included `vercel.json` also configures the Vite static build.
- **Firebase Hosting**: `firebase.json` is configured to serve `dist/` with SPA rewrites. Use the GitHub Action in `.github/workflows/firebase-deploy.yml` for automatic deploys from `main`.
- **GitHub Actions**: a Vercel workflow is also included for automatic Vercel deploys from `main` when the required secrets are configured.

## Accessibility Notes

- All interactive elements have visible keyboard focus states
- `prefers-reduced-motion` is respected globally
- Semantic landmarks (`header`, `main`, `section`, `footer`) and `aria-label`s are used throughout
- A "Skip to content" link is available for keyboard users

---

Designed and developed by Kim Dexter Diano.
