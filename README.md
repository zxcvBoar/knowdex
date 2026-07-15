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

## Image Assets

`public/images/` is organized by purpose — `profile/`, `projects/`, `certificates/`,
`awards/`, `experience/`, `education/`, `icons/`, and `misc/`. Each folder is tracked with a
`.gitkeep` placeholder; drop real images in and reference them from `src/data/` or the
relevant component. See `public/images/README.md` for details.

## Replacing the Resume

The **Download Resume** button links to `/public/resume.pdf`. It's generated from
`scripts/generate_resume.py` (requires `pip install reportlab`):

```bash
python3 scripts/generate_resume.py
```

Edit the content directly in that script, then re-run it to regenerate the PDF. You can also
swap `public/resume.pdf` for your own file directly — just keep the filename the same.

## Deployment

This is a static site after `npm run build` — deploy the `dist/` folder anywhere, or use one
of the two included GitHub Actions workflows for automatic deploys on every push to `main`.

### Deploy to Firebase Hosting

Workflow: `.github/workflows/firebase-deploy.yml`

1. Update `.firebaserc` with your real Firebase project ID (replace `your-firebase-project-id`)
2. In your GitHub repo, add these secrets under **Settings → Secrets and variables → Actions**:
   - `FIREBASE_SERVICE_ACCOUNT` — a Firebase service account JSON key with Hosting deploy access
   - `FIREBASE_PROJECT_ID` — your Firebase project ID
3. Push to `main` — the workflow builds the site and deploys `dist/` to Firebase Hosting

### Deploy to Vercel

Workflow: `.github/workflows/vercel-deploy.yml`

1. Link the project once locally with `vercel link` (or create the project in the Vercel
   dashboard) to get your org and project IDs
2. Add these repo secrets:
   - `VERCEL_TOKEN` — a personal Vercel access token
   - `VERCEL_ORG_ID` — your Vercel organization/team ID
   - `VERCEL_PROJECT_ID` — the Vercel project ID
3. Push to `main` — the workflow builds via the Vercel CLI and deploys to production

### Other static hosts

- **Netlify**: connect the repo, build command `npm run build`, output directory `dist`
- **GitHub Pages**: push `dist/` to a `gh-pages` branch, or adapt one of the included workflows
- **Any static host**: upload the contents of `dist/` directly

## Accessibility Notes

- All interactive elements have visible keyboard focus states
- `prefers-reduced-motion` is respected globally
- Semantic landmarks (`header`, `main`, `section`, `footer`) and `aria-label`s are used throughout
- A "Skip to content" link is available for keyboard users

---

Designed and developed by Kim Dexter Diano.
