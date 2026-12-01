# Cloudflare Pages build setup

For this static HTML/CSS/JavaScript site, configure Cloudflare Pages:

- **Framework preset:** None
- **Build command:** `npm run build`
- **Build output directory:** `.`
- **Root directory:** `TML` (only if your GitHub repository keeps the site inside a `TML` folder; otherwise leave it blank / use the repository root)
- **Node.js version:** 20 or newer

The build command runs `build-articles.js`, which generates static HTML pages for the default articles and refreshes the sitemap.

This only configures the build process. Articles added through the admin system will not automatically trigger a Cloudflare Pages build unless a deployment trigger/webhook workflow is separately configured.
