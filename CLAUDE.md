# CLAUDE.md

## Commands

- `npm ci` installs dependencies.
- `npm run dev` runs the development server with draft posts.
- `npm run build` generates the production site in `dist/`.
- `npm run preview` serves the production build locally.
- `npx prettier --check <files>` checks formatting for the given files.

## Architecture

- `src/content/blog/` contains Markdown posts loaded by `src/content.config.ts`.
- `src/pages/` defines static pages and RSS endpoints.
- `src/layouts/` and `src/components/` contain shared Astro templates.
- `src/styles/global.css` is the Tailwind CSS entry point. Astro builds it through the Tailwind Vite plugin.
- `public/` contains assets copied directly into `dist/`.
- `@astrojs/sitemap` generates the sitemap during the production build.
- `Dockerfile` builds the static site and serves it with Caddy.
