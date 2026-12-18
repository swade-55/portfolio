# portfolio

Samuel Wade's portfolio site: React, TypeScript, Tailwind, Vite. Deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main`.

## Edit content

Everything on the page comes from `src/content.ts`: summary, experience, projects, skills,
education, links. No phone number or email is published; contact goes through LinkedIn and GitHub.

Project screenshots: put resized PNG or JPEG files in `public/projects/` and add
`images: [{ src: "projects/<file>", alt: "..." }]` to the project in `src/content.ts`.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` type-checks and writes `dist/`.

## Deploy

GitHub Pages, project site at `https://swade-55.github.io/portfolio/`. One-time setup in the repo's
Settings → Pages: set Source to "GitHub Actions". GitHub Pages on a private repository needs a paid
plan; on the free plan make the repository public first. For a custom domain, set the `BASE_PATH=/`
environment variable in the build step and add a `public/CNAME` file.
