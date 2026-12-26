# muratov.space

Source for muratov.space, a static blog built with Astro and Tailwind CSS.

## Development

Use the Node.js version in `.nvmrc`.

```shell
npm ci
npm run dev
```

Add posts as Markdown files under `src/content/blog/`. The filename determines the URL slug. Use quoted ISO 8601 timestamps for `pubDate` and the optional `updatedDate`. Posts with `draft: true` appear in development and are excluded from the production site and RSS feeds.

## Build and deployment

```shell
npm run check
npm run build
npm run preview
```

Astro writes the static site to `dist/` and generates the sitemap at `/sitemap-index.xml`. The Docker image builds the site with Node.js and serves it with Caddy on port 80.
