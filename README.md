# JO SQUAD SOLUTIONS website

Multi-page React + Vite site (React Router, GSAP ScrollTrigger, Lenis) deployed to GitHub Pages.

```bash
npm install
npm run dev               # http://localhost:5173/YOUR-REPO-NAME/
npm run build             # dist/ (also writes dist/404.html for SPA routing on GitHub Pages)
npm run preview           # http://localhost:4173/YOUR-REPO-NAME/
npm run optimize-frames   # rebuild public/frames from the raw JPG sequence
npm run deploy            # build + publish dist/ to the gh-pages branch
```

- Copy: `src/data/content.js`. Design system: `DESIGN.md`.
- Repo name: `REPO_NAME` in `vite.config.js` (and `homepage` in package.json).

## Hero frames

Raw JPGs live outside `public/` (here: `Building_painted_sand-beige_0dae83d4_1080p-frames/`, git-ignored) and are never shipped.
`scripts/optimize-frames.mjs` keeps every 2nd frame when there are more than 150, writes WebP sets to
`public/frames/desktop` and `public/frames/mobile`, plus `poster.webp`, `first.webp`, `og.jpg` and `src/data/frames.json`.
Size limits (desktop < 12 MB, mobile < 5 MB) are enforced by lowering quality, then desktop resolution.

To use a new sequence: `node scripts/optimize-frames.mjs path/to/jpg-folder`.

## Deploy to GitHub Pages

1. Create an empty repo on GitHub, e.g. `josquadsolutions` (no README).
2. Set the name in `vite.config.js` → `const REPO_NAME = 'josquadsolutions'` (and `homepage` in package.json).
3. Push the code:
   ```bash
   git init
   git add .
   git commit -m "JO SQUAD SOLUTIONS website"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
4. Publish: `npm run deploy` (builds, then pushes `dist/` to the `gh-pages` branch with `.nojekyll`).
5. On GitHub: Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: **gh-pages** / **(root)** → Save.
6. After a minute the site is live at `https://<username>.github.io/<repo>/`.

Later updates: commit, push, `npm run deploy` again.

Direct links and refreshes on `/about`, `/services` etc. work through `dist/404.html` (a copy of `index.html`).
GitHub serves it with a 404 status code, which browsers ignore; search engines may index fewer inner pages
than with a custom domain + server rewrites.
