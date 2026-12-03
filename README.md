# Astro portfolio

Use Node.js 24. Run `npm ci` on a fresh checkout, then `npm run dev` to open the development site.

## Add a project

Place screenshots in `public/screenshots/`. Edit `src/data/portfolio.ts` to set each project's title, description, screenshot path (for example `screenshots/home.webp`), alt text, and HTTPS link. Empty image and URL fields render a placeholder and a plain title. Add or remove entries to change the gallery.

## GitHub Pages

Push the project and its lockfile to the master branch of your GitHub repository. In Settings > Pages, select GitHub Actions. Push a commit or run the Deploy portfolio workflow manually. The workflow gets the base path from GitHub Pages, so assets work on project sites such as /portfolio/.

Use `npm run build` and `npm run preview` to preview the production build. Set PAGES_URL before both commands to test a repository subpath locally.

## Frontend

The page and responsive styles live in src/pages/index.astro and src/styles/site.css. The hero wireframe is generated at build time and responds to pointer movement in the browser. Client-side scripts, canvas and WebGL components can run on the same static host.
