# Hossein Hassannejad — Portfolio

Personal portfolio, services, resume, and bilingual (English / Persian) blog. Built with Astro, Tailwind CSS, and MDX.

## Requirements

- Node.js 22.23.4 or newer
- npm

## Commands

| Command                        | Action                                                |
| :----------------------------- | :---------------------------------------------------- |
| `npm install`                  | Install dependencies                                  |
| `npm run dev`                  | Start the dev server at `http://localhost:4321`       |
| `npm run build`                | Build the static site to `./dist/`                    |
| `npm run preview`              | Preview the production build locally                  |
| `npm run preview:cloudflare`   | Preview the build with the Cloudflare Workers runtime |
| `npm run deploy:cloudflare`    | Build and deploy to Cloudflare Workers                |

## Deploy to GitHub Pages

The repository (`husen-hn.github.io`) is a GitHub user site, so it is served from the domain root.

1. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions** (one time).
2. Push to `master` (or run the workflow manually). `.github/workflows/deploy-pages.yml` installs dependencies, builds the site, and deploys `dist/` on every push.
3. The site is published at `https://husen-hn.github.io/`.

> The workflow uses the default `GITHUB_TOKEN`, which cannot enable Pages by itself. If the run stops at **Enable GitHub Actions Pages**, repeat step 1 and re-run the workflow.

The canonical URL, sitemap, and structured data use `https://apos.ir`, configured via `site` in `astro.config.mjs`. To use the custom domain:

1. Add `apos.ir` under **Settings → Pages → Custom domain** (this creates the `CNAME` record for the deployment).
2. Point the domain's DNS at GitHub Pages (`A`/`AAAA` records for the apex, or a `CNAME` for `www`).
3. Enable **Enforce HTTPS**.

If you prefer the default `husen-hn.github.io` URL instead, change `site` in `astro.config.mjs` to `https://husen-hn.github.io`.

## Deploy to Cloudflare Workers (optional)

A Workers static-assets configuration is included in `wrangler.jsonc`.

```sh
npm run deploy:cloudflare
```

The first deploy requires `npx wrangler login` and an existing Cloudflare account. Add a custom domain from the Cloudflare dashboard if needed.

## Project structure

```text
/
├── .github/workflows/   # GitHub Pages deployment
├── public/              # Static assets, headers, AI discovery files
├── src/
│   ├── components/      # Astro UI components
│   ├── content/blog/    # MDX articles (en / fa)
│   ├── i18n/            # UI translations
│   ├── layouts/         # Base layout, SEO, theme bootstrap
│   ├── lib/             # Formatting and structured-data helpers
│   ├── pages/           # Routes (including 404)
│   └── styles/          # Global styles and article typography
├── astro.config.mjs
├── wrangler.jsonc
└── package.json
```
