# Image Assets

Structure for future image assets used across the portfolio. Drop files into the
relevant folder and reference them from `src/data/` or the corresponding component.

- `profile/` — headshots, avatar images
- `projects/` — project screenshots and previews (already populated with generated
  placeholders; see `scripts/generate_project_placeholders.py` at the project root)
- `certificates/` — certification and training certificate scans
- `awards/` — award photos or certificates
- `experience/` — work/internship-related images
- `education/` — school, campus, or graduation images
- `icons/` — custom icons not covered by lucide-react
- `misc/` — anything that doesn't fit the categories above

Each folder contains a `.gitkeep` placeholder so the empty structure is tracked by
Git — safe to delete once a folder has real files in it.
