# nowaki.dev

The landing page and docs for [Nowaki](https://github.com/Tettu0530/nowaki), built with Nowaki itself.

It uses the published `@nowaki-dev/runtime` and `nowaki` packages from npm, so the site also serves as a check that a released Nowaki works outside the framework's own monorepo.

## Develop

Requires Node.js 22+ and pnpm.

```bash
pnpm install
pnpm dev          # http://127.0.0.1:3000
```

## Layout

```
routes/       pages: / (landing), /ja, /docs/ and /docs/quickstart/; /docs/[...slug] renders content/docs/
content/docs/ the framework docs, synced from Tettu0530/nowaki: node scripts/sync-docs.mjs <tag> (never edit by hand)
components/   shared server components
islands/      client islands (only the copy button; the weather chart and its switches are SVG and CSS)
lib/          copy (i18n.ts), styles (style.ts is the base, motion-style.ts the scroll and page transitions), the chart (chart.ts, storm.ts, coast.ts), version and bundle size
assets/fonts/ self-hosted Barlow, Barlow Semi Condensed, Overpass Mono (Latin subsets, OFL)
static/       robots.txt, llms.txt, og.png, .well-known/ai-catalog.json (copied to public/)
scripts/      docs sync, coastline and social-image generators, prerender finishing
```

## Design

[DESIGN.md](./DESIGN.md) describes the visual system: a surface weather chart where every isobar is 1 KB of JavaScript.
The coastline is from [Natural Earth](https://www.naturalearthdata.com/) (public domain).

## Deploy

The site is pre-rendered to static files and deployed to Cloudflare Pages. See [DEPLOY.md](./DEPLOY.md).

```bash
pnpm prerender    # writes public/
```

## License

[MIT](./LICENSE)
