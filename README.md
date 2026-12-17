# adipurohit.com

Personal site for Aditya Purohit. Plain HTML and CSS, no build step.

## Files

- `index.html`: landing page
- `portfolio/`: maker portfolio page and its images
- `styles.css`: styles, with automatic dark mode
- `favicon.svg`: tab icon
- `llms.txt`: plain-text summary for AI crawlers and assistants
- `resume.pdf`: current resume, linked from the Resume button

## Deploy

Hosted as a Cloudflare Worker with static assets (`adipurohit-com`), connected to this repo. Every push to `main` runs `npx wrangler deploy`, which reads `wrangler.jsonc`. That file serves `404.html` for missing pages and keeps the `adipurohit.com` custom domain. `.assetsignore` keeps repo-only files off the site.

## Search and sharing

- `sitemap.xml` and `robots.txt` at the root. Update `lastmod` in the sitemap when a page changes.
- Each page has a title, description, canonical link, Open Graph and Twitter tags, and JSON-LD.
- Share cards: `og.jpg` (home) and `og-portfolio.jpg`, both 1200 x 630.
- Photos live in `portfolio/img` as WebP, no larger than 1600 px on the long edge.
