# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed):

- **Evaluators:** web developers on Next.js or Astro who arrive to judge whether Nowaki is worth trying or switching to. They want the honest trade-offs, the numbers, and the shortest path to a running app.
- **Toolchain enthusiasts:** developers interested in Rust/oxc tooling who arrive for the mechanism: how the pipeline, the Rust production runtime, and Jetstream actually work.

Both are technical, skeptical of marketing, and read on desktop first, but land from mobile links too.

## Product Purpose

nowaki.dev is the landing page (en at `/`, ja at `/ja`) and documentation (`/docs/*`, English) for Nowaki (野分), a full-stack web framework on a Rust toolchain that ships to npm. Success: an evaluator understands what is different within the first screens and runs `npm create nowaki@latest`; a reader of the docs can build with it.

The site is built with Nowaki itself from the published npm packages, so it doubles as a release check (weekly CI prerender).

## Positioning

- Full-stack like Next.js (layouts, middleware, loaders, actions, API routes, server functions), islands like Astro (zero JS by default), whole toolchain in Rust (oxc), installed with npm with no Rust required.
- The one thing neither Next nor Astro has: **Jetstream**, a live stateful island that ships zero component JavaScript (server state, HTML patches over WebSocket, ~2 KB runtime).
- Tone is deliberately honest: a side-by-side comparison "without spin", an explicit "not the sweet spot yet", and "honest about alpha".

## Operating Context

- Static prerender (`pnpm prerender` → `public/`), deployed to Cloudflare Pages. No per-request data.
- Stack: Nowaki + Preact; only components under `islands/` hydrate. Docs pages have no islands and ship zero JS.
- Copy for the landing lives in `lib/i18n.ts` (en + ja). The docs are the framework's own docs/ synced from Tettu0530/nowaki at a tag (`node scripts/sync-docs.mjs <tag>` writes `content/docs/` and `lib/docs-source.json`) and rendered by `routes/docs/[...slug].tsx` through Nowaki's content collections. Never hand-edit `content/docs/` (reference pages are generated upstream); fix the docs upstream and sync again. Only `/docs/` (overview) and `/docs/quickstart/` are written here, in `routes/docs/*.tsx`. The sidebar order is `lib/docs-nav.ts`; old chapter URLs redirect via `nowaki.config.mjs`. Every synced page says which release it describes.

## Capabilities and Constraints

- **The site must prove its own claim (confirmed):** the landing page states how much JavaScript it ships (gzip, Preact, island runtime and router included; 14 KB as of the 2026-11 redesign, measured with `gzip -9` over the files the page loads) and that a no-island page ships 0 KB. The pre-redesign "12 KB" did not hold under that measurement (~18 KB). That claim stays. Motion must therefore be built with CSS (scroll-driven animations, transitions) and small WAAPI/IntersectionObserver islands, not GSAP or other animation libraries. If the measured number changes, the copy must be updated to the real measurement.
- Docs pages remain zero-JS.
- `prefers-reduced-motion` must be honored (the current implementation already does).
- **No liquid glass (decided 2026-11-02).** The SVG-displacement lens (`backdrop-filter: url()`) was prototyped and dropped: it renders only in Chromium, and WebKit reports `@supports` true while drawing nothing. Do not reintroduce Chromium-only visual effects.
- **Bold scroll motion, in CSS only (the owner asked for more aggressive scroll animation, 2026-12-27).** The landing pins the chart and the scroll plays the five measured readings; other sections, the inner pages and page changes move too, and the docs stay still. It costs no JavaScript: the landing stays at 8.33 KB, the other pages at 0. Chrome 159, WebKit 27.2 and Firefox 162 all support `animation-timeline: view()`, named timelines and cross-document view transitions (tested 2026-12-27). There is no script fallback: without support, with reduced motion, and in print, the page is the finished static drawing.
- Two locales on the landing (en, ja); typography and layout must work for Japanese text as well as English.
- **1.0.0-rc.1 (2026-11-15) and the docs move (maintainer decision: one source of docs).** The hand-written chapters were replaced by the synced framework docs (guides, deploy, reference, upgrade and migration guides, troubleshooting, stability), pinned to v1.0.0-rc.1 and labeled "the 1.0 release candidate; 0.20.0 works the same". `latest` on npm stays 0.20.0, so the hero still shows 0.20 and `npm create nowaki@latest`; the quickstart shows `@next` for the candidate. Markdown code arrives with a light theme's inline colors; lib/docs-style.ts maps them onto the code plate.
- **0.20.0 (2026-11-14), the API freeze.** No codename (the release line shows "0.20" alone). The site no longer says "alpha" or "the API may change": say "pre-1.0, API frozen since 0.20", and keep "not for production-critical work until 1.0" (ROADMAP still says production use is not yet recommended). /docs/stability/ summarizes STABILITY / SUPPORT / GOVERNANCE. Upstream SUPPORT.md still said "0.19.3 today" at v0.20.0; the site says 0.20.0.
- **0.18.1, 0.18.2 and 0.19.3 "Bora" (2026-11-11/12).** From 0.19.3 the CLI, runtime and create-nowaki share one version; the CLI refuses an older runtime, so bump both together. 0.19.3 makes API and file routes reject cross-site writes by default; never describe them as warning-only again. **No new benchmark figures until 1.0 (maintainer, 2026-11-12):** keep the measured ones with their versions (0.17.3, PR #163) and do not publish 0.18 / 0.19 comparisons.
- **0.18.0 "Sirocco" (2026-11-10).** Routing for larger apps; docs page /docs/larger-apps/, upgrade notes in the quickstart, examples/gallery as the reference app. The /benchmarks numbers stay at 0.17.3 until the benchmark session re-measures the five frameworks on the released 0.18 and updates BENCHMARKS.md.
- **Benchmarks on 0.17.3 (Tettu0530/nowaki PR #163, 42a4136, 2026-11-09).** With the router loading on intent, Nowaki now ships the least first-load JS on every page of the blog (8.67 against Astro 9.90 KB on /); every place that compares JS must say the router is not counted. Astro still adds less per island (0.24 against 0.29 KB), and the scaling note says so. Uncached post page 9,615 req/s (SvelteKit 6,348, Astro 5,390). Docs site measured on 0.17.2: warm 3.7–4.2x faster than Astro, cold slower.
- **0.17.0 "Mistral" (2026-11-06).** Content sites. The SPA router now loads on intent, so "This page ships N KB" counts only the first load (islands runtime, the copy-button island and what they import statically; lib/bundle.ts walks the chunks' static imports) and lists the router separately as not counted. The docs-site benchmark (Nowaki vs Astro, benchmarks/docs-site/summary.json) is on /benchmarks with its cold numbers, where Nowaki is slower (AVIF, no C codecs), next to the warm ones (3.8–4.4x faster); never show only the warm ones. Migration guide from Astro at /docs/migrate-astro/.
- **Site redesign, "the weather chart" (chosen by the owner 2026-12-27).** The November design (dark ground, serif numerals, susuki accent, island map) looked ordinary, so all of it was replaced; only the name had to stay. JavaScript is air pressure and every isobar is 1 KB. Landing: the chart with a framework switch, when each part lands, this page's weight, Jetstream (CSS-only demo), the build, one benchmark chart with four tabs, the outlook, close. The detailed comparisons stay on /benchmarks. The copy-button island is still the only script. No kickers (labels above headings). Rules: DESIGN.md. Code: components/Landing.tsx, components/Chart.tsx, lib/home-style.ts.
- **Sizes on the page follow the current release (2026-12-27).** live.js is 2.1 KB (2181 B, gzip -9, 0.20.0 server build) and the build section's example was rebuilt on 0.20.0: Counter.js 0.2 KB, islands.js 1.5 KB. These are file sizes, not benchmarks. "Best on all four" always carries the router note in the same sentence, and the 1000-connection figure is labeled as a separate 0.16.1 run.
- **Japanese copy reads like a Japanese OSS site, not a translation (decided 2026-11-05).** The owner found the earlier ja copy 胡散臭い (machine-translated feel). Reference: ja.vite.dev, ja.react.dev, ja.vuejs.org, docs.astro.build/ja. Rules:
  - Headings never end with 。; write noun phrases or short descriptive phrases (「動作環境」「デフォルトで安全」), not translated English slogans.
  - The hero tagline stays in English ("Calm pages. JavaScript only where you mark it.", marked `lang="en"`), as Vite, Vue and TypeScript do; the Japanese starts with a plain description sentence (「Nowaki は、…フルスタック Web フレームワークです。」).
  - Terms follow Astro's Japanese docs: アイランド / クライアントアイランド / ハイドレート / レンダリング; live islands are 「Jetstream アイランド」. Never 島. Also デフォルト (not 既定), ヘッダー, サーバー, プレゼンス.
  - Body is です・ます, one idea per sentence, with a clear subject; a space between Japanese and Latin words.
  - Glue phrases with U+2060 / U+00A0 and allow breaks with `<wbr>` only where the component renders HTML; check breaks with and without `word-break: auto-phrase`.
  - Japanese headings are gothic (ブロック体), not Mincho (owner, 2026-11-05); see DESIGN.md.

## Brand Commitments

- Name: Nowaki, with the kanji 野分 (an autumn storm wind) explained in the footer. The mark is `assets/nowaki-mark.svg` (2026-12-27): an N whose diagonal is a weather front with one blue triangle and one red semicircle. The framework repo still carries the older typhoon-eye mark in #D8BF86. The site's motif is the surface weather chart.
- Owner: a personal open-source project by Tettu0530 (MIT © 2026 Tettu0530). No VorEdge naming or contact on the site.
- Status is **pre-1.0 with a frozen API** and must be stated plainly.
- **"Supported by Ungrange"** (owner, 2026-12-27): on the landing chart and in every footer, in English in both languages, linked to `https://ungrange.com`. The wordmark comes from the Plyfold landing page. No brand guideline was found, so it is used flat in the text colour.
- Links: GitHub `https://github.com/Tettu0530/nowaki` (the old nowaki-dev/nowaki URL is retired), npm `nowaki`, crates.io `nowaki`.

## Evidence on Hand

- Measured numbers in the copy: this page's JS is computed from the build at render time (`lib/bundle.ts`, gzip -9; 14 KB in 2026-11 on 0.12, 13 KB on 0.13). Head-to-head (this repo's `benchmarks/`, five frameworks on one tiny counter app, one machine, median of 3, read by the page from `benchmarks/results/summary.json`; re-measured 2026-11-04 with like-for-like metrics): dev first page (start until GET / returns the page) Nowaki 197 / SvelteKit 722 / Next 1272 / Astro 1614 / Nuxt 2068 ms; build including HTML (Nowaki timed as `nowaki prerender`, since `nowaki build` writes no HTML) Nowaki 187 / Astro 687 / SvelteKit 944 / Next 2140 / Nuxt 3607 ms; first-load JS in the browser (files plus inline scripts, gzip) Astro 9.4 / Nowaki 13.3 (4.1 of it the idle-loaded router) / SvelteKit 31.2 / Nuxt 67.0 / Next 133.5 KB. Never compare ready lines or `nowaki build` time against the others' prerendering builds. The app is tiny, so the figures mostly show fixed cost. The landing's "At scale" block reads benchmarks/scaling/summary.json, a copy of Tettu0530/nowaki benchmarks/compare/results/summary.json (commit 3257906): static build 1 to 1000 pages Nowaki 199 to 700 ms (0.51 ms per page), Astro 778 to 1355, SvelteKit 965 to 1926, Nuxt 2282 to 3807, Next 2029 to 4845; dev first page at 1000 pages Nowaki 242 ms, the lowest; home-page JS at 10 islands Astro 11.8 KB against Nowaki 16.4 KB, and each island adds 0.25 KB on Astro against 0.29 KB on Nowaki (0.15.0; 0.34 KB on 0.14.0). Production servers (PR #89, re-measured on 0.15.0 in PR #94; 100 pages, oha 50 connections 10 s, median of 5): post page rendered per request Astro 6821 / SvelteKit 6741 / Nowaki 4183 / Nuxt 2150 / Next 1270 req/s (Nowaki is third; the cause was import() on every request through the ESM loader hooks, fixed in Tettu0530/nowaki PR #101, re-measure when it ships. Never say the Rust-to-Node forwarding is the cause: measured, it costs almost nothing); with ISR Nowaki 144,750 (likely bounded by the load generator) / Nuxt 19,996 / Next 4,844 req/s, Astro and SvelteKit have no built-in ISR; idle memory Nowaki 302 MB lowest; NOWAKI_CSP=enforce 4370 req/s, no measurable cost. Scaling on 0.15.0: static build at 1000 pages Nowaki 504 ms (700 on 0.14.0), Astro 1150 ms. Always show the uncached loss next to the ISR win. Astro ships the least JS here; never claim Nowaki ships the least. The framework repo's BENCHMARKS.md figures (Astro 10.4, Nowaki 9.1) used a static method that over-counted Astro and left out Nowaki's router; do not reuse them, nor the older "18x" dev claim. WordPress was left out by the user's choice (no build or dev server to compare).
- 0.14.0 "Gale" (2026-11-04) is the security release: default security headers, CSRF 403 on page actions, `serverFn(schema, impl)`, `ServerFnError`, opt-in CSP (`NOWAKI_CSP`, never say it is on by default), expiring Jetstream signatures, `NOWAKI_TRUST_PROXY`, and the cloudflare live-island fix. live.js is 1.5 KB gzip in 0.14.0.
- 0.15.0 "Cyclone" part 1 (2026-11-04) is Jetstream 2: live islands on the node, bun, deno, vercel and cloudflare adapters (one POST per event, no server push, no presence), rooms (`live.room`, `live.shared`, per-room presence), live queries (`live.subscribe`, `live.load`, `publish(topic)`), form events and keyed morph, `getContext()` and `live.authorize`. Static output (`nowaki prerender`) still renders a live island's first HTML only (live.js loads, its POSTs fail with `nowaki:live-error`). Always state the single-process limit: rooms, `publish()` and presence stay in one server process, don't reach other instances, and rooms start empty after a restart. Still open: rooms surviving a restart, stale notifications and resume token, fan-out benchmark. live.js is 1.9 KB gzip on 0.15.0 (1968 B). The LP head-to-head has Nowaki re-measured alone on 0.15.0 (11.4 KB in the browser, router included; never use the CHANGELOG's 8.69 KB, a different count); the "At scale" and "In production" blocks are 0.15.0 data (Tettu0530/nowaki 3ee0c7e, PR #94). The Jetstream page shows the fan-out benchmark (PR #95, BENCHMARKS.md @0eff385): 1000 connections on nowaki start, p95 per patch 63.2 ms (live query) and 67.5 ms (rooms), 0 missed; always keep its caveats (same-machine client, built from source, sent one connection after another per issue #97, dev/start only).
- 0.16.0 "Chinook" (2026-11-05): production modules imported once (about 4x throughput, Tettu0530/nowaki #101), route JS budgets (#106), dev MCP endpoint (loopback only, #103), br/gzip + ETag/304, ISR warmed at startup, streams not buffered, `streaming = "early"`, Jetstream stale reload, rooms saved across a `nowaki start` restart (still one process), one render per publish (#97/#114), static output ships no live.js (#93), the npm shim no longer leaves a Node process on Linux/macOS (#91), build hints. Official 0.16.0 re-measure (Tettu0530/nowaki PR #118, a97a3c0): uncached post page Nowaki 10,424 req/s first (Astro 6,672, SvelteKit 6,215, Nuxt 1,950, Next 1,105), TTFB p50 0.20 ms vs Astro 0.24, idle memory Nowaki 275 MB lowest, ISR 122,454 req/s; static build at 1000 pages 384 ms (Astro 1,258); Astro still ships the least JS (9.49 vs 11.46 KB); fan-out p95 27.0 / 29.5 ms (63.2 / 67.5 on 0.15). LP head-to-head on 0.16.0: 202 ms dev first page, 187 ms prerender, 11.4 KB; live.js 2051 B gzip (server build). Quote only these official numbers, never local pre-runs.
- Feature list, "works today" and roadmap lists in `lib/i18n.ts`.
- No testimonials, customer logos, adoption numbers, or star counts exist. Do not fabricate them.

## Product Principles

1. Prove, don't claim: the site itself is the demo, so every number shown must be true of this build.
2. Honest over hype: trade-offs and alpha status are part of the pitch.
3. Fast to a running app: the install command is always one glance away.
4. Mechanism is content: enthusiasts come for how it works; show it.
