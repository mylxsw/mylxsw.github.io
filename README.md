# Gulu AI website

The company homepage for [gulu.ai](https://gulu.ai), built with React, TypeScript and Vite.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, build to docs/, and preserve the custom domain
npm run preview   # serve the production build
npm run lint
```

`docs/` is the production static site. GitHub Pages publishes the `main` branch at `/docs` on `https://gulu.ai/`. The build preserves the root `CNAME` (or an explicit `PAGES_CNAME`, `CNAME`, or `VITE_CNAME` environment override) and copies `public/.nojekyll` to disable Jekyll processing.

## Editing content

- **Products:** `src/data/products.ts`. The first product with `featured: true` is the large card. To use a real logo, put the image in `public/logos/` and set `logo: '/logos/<file>.png'`. Without a logo, the card shows the two-letter `monogram`.
- **Navigation, model list, contact email:** `src/data/site.ts`. The contact email preserves the address from the previous live homepage.
- **Colors and fonts:** the tokens at the top of `src/styles/global.css`.
- **Company logo:** `public/brand/gulu-mark.svg` is the vector version of the approved violet G concept. Navigation, footer, and browser icon use the same file. The adjacent wordmark inherits the foreground color for dark/light backgrounds.

### Blog posts

English engineering notes live in `content/blog/`. One post is one kebab-case Markdown file, and the file name is the URL slug (`content/blog/local-whisper-on-a-laptop.md` becomes `https://gulu.ai/blog/local-whisper-on-a-laptop/`).

```markdown
---
title: Local Whisper on a laptop
description: Two sentences for search results and the RSS preview. Required.
date: 2027-01-12
tags: [local-first, macos]
chineseUrl: https://aicode.cc/<article>   # optional, only when a Chinese edition exists
image: /blog/local-whisper-on-a-laptop.png # optional, 1200x630 social card
draft: true                                # optional, hides the post
---

Body markdown. GitHub-flavoured: headings, lists, tables, code fences, images.
```

`npm run build` renders every published post into a static page with no client JavaScript, then refreshes `docs/sitemap.xml`, `docs/blog/rss.xml`, and `docs/llms.txt` from the `public/` sources, so a rebuild never appends twice. The build fails on a non-kebab file name, a missing `title`/`description`, a `date` that is not `YYYY-MM-DD`, a `description` shorter than 40 characters, or a duplicate slug. Commit the generated `docs/blog/` output together with the source.

Chinese articles are published on [aicode.cc](https://aicode.cc) instead of a `zh` locale route here; `chineseUrl` links the English post to its Chinese edition and posts without it fall back to a note pointing at aicode.cc.

The five product icons in `public/logos/` are restored unchanged from `backup/pre-gulu-ai-2026-10-08:src/assets/`. They were checked against the corresponding product projects, including the current AIdea iOS app icon. These bundled images replace the letter placeholders and do not depend on external image hosts.

## Structure

```
src/
  App.tsx              page sections in order
  data/                products and site content
  components/          one component (and its CSS) per section
  styles/global.css    design tokens and shared styles
```

## Publish and rollback

Use `npm ci`, `npm run lint`, and `npm run build` before committing the source and generated `docs/` files to `main`. The existing `make run`, `make build`, and `make push` commands remain available. GitHub Pages keeps its existing custom domain and publishing source; no DNS or hosting changes are required.

The homepage was imported from [`mylxsw/gulu-ai-website`](https://github.com/mylxsw/gulu-ai-website) at commit `442a81232bacf738f0aade462b908a95a7ea4c1f`. Deployment-only adaptations are the `docs/` output, relative asset base, CNAME build step, `.nojekyll`, the previous contact email, and excluding generated `docs/` assets from lint.

The complete previous source and deployed assets are preserved in [`backup/pre-gulu-ai-2026-10-08`](https://github.com/mylxsw/mylxsw.github.io/tree/backup/pre-gulu-ai-2026-10-08) at commit `294b0f89fecbd256f79fe11a310bc5e636b8d509`. To restore the previous site, revert the migration commit on `main`, push, and verify the resulting GitHub Pages deployment. Do not force-push or change the Pages source to perform a rollback.
