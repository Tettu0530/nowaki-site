---
name: Nowaki
description: A printed surface weather chart for a Rust-toolchain web framework. JavaScript is air pressure, one isobar per KB.
colors:
  sea: "#bfe0ee"
  sea-pale: "#e2f1f7"
  land: "#e9e3a4"
  land-pale: "#f6f2cb"
  paper: "#fbfdfe"
  ink: "#10264a"
  ink-hover: "#1b3a6d"
  body: "#24395c"
  muted: "#435b7d"
  cold: "#1c57c9"
  warm: "#d3262b"
  warm-hover: "#b91d22"
  warm-ink: "#b01b22"
  iso: "#2b4d86"
  rule: "rgb(16 38 74 / .22)"
  rule-on-land: "rgb(16 38 74 / .35)"
  off: "#7896ad"
  off-on-land: "#8b823c"
  muted-on-land: "#5b5a35"
  deep-body: "#c9dcec"
  deep-rule: "rgb(191 224 238 / .3)"
  deep-code: "rgb(191 224 238 / .16)"
  cold-on-deep: "#7db4ff"
  warm-on-deep: "#ff6b63"
  packet-up: "#ff9d97"
  packet-down: "#a9cdff"
typography:
  display:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", \"Hiragino Kaku Gothic ProN\", \"Noto Sans JP\", sans-serif"
    fontSize: "clamp(3.1rem, 6.4vw, 5.75rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", sans-serif"
    fontSize: "clamp(2.7rem, 6vw, 5.2rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.025em"
  reading:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", sans-serif"
    fontSize: "min(20vw, 40svh)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", sans-serif"
    fontSize: "clamp(2.3rem, 4.3vw, 3.9rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline-inner:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", sans-serif"
    fontSize: "clamp(2rem, 3.4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Barlow Semi Condensed\", \"Hiragino Sans\", sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "\"Barlow\", \"Hiragino Sans\", \"Hiragino Kaku Gothic ProN\", \"Noto Sans JP\", system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "\"Barlow\", \"Hiragino Sans\", sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "\"Barlow\", \"Hiragino Sans\", sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
  code:
    fontFamily: "\"Overpass Mono\", ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0px"
spacing:
  gutter: "clamp(18px, 2.8vw, 40px)"
  section: "clamp(72px, 8vw, 120px)"
  section-inner: "clamp(56px, 6vw, 92px)"
  rule: "2px"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.cold}"
    textColor: "#ffffff"
  install-command:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "0 10px 0 22px"
    height: "64px"
  bulletin:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.body}"
    rounded: "{rounded.none}"
    padding: "16px 20px 14px"
  code-plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "18px"
---

# Design System: Nowaki

## Overview

**Creative North Star: "The surface weather chart"**

The site is a printed surface chart, the kind in a Japanese newspaper: pale sea, yellow land, dark blue ink, and exactly two signal colours. JavaScript is air pressure. On the landing chart every isobar is 1 KB, so a heavy page looks like a storm and a page without islands is a high marked "0 KB". Nowaki is 野分, an autumn storm wind.

The chart is a working instrument, not wallpaper. Every mark means one thing on every page:

| Mark | Meaning |
|---|---|
| Isobars around **L / 低** | JavaScript, one ring per KB, every fifth ring heavier |
| **H / 高** with "0 KB" | a page that ships no JavaScript |
| Cold front (blue line, triangles) | HTML coming from the server |
| Warm front (red line, semicircles) | JavaScript waking up in the browser |
| Stationary front (blue and red, alternating) | Jetstream: browser and server in standing exchange |
| ○ / ◎ / ● | clear: a good fit; cloud: partly, or on the way; rain: not yet |

**Key Characteristics:**
- Light, flat, printed. No dark theme, shadows, gradients or rounded corners.
- Colour is a signal. Blue is server and Nowaki, red is browser JavaScript and weight.
- State is carried by shape as well as colour (triangle, semicircle, line weight).
- The scroll is weather: it raises the pressure or moves time on. All of it is CSS, and the page is complete without it.

## Colors

Four printed grounds and two signals.

### Primary
- **Chart ink** (`ink` #10264a): headings, 2px rules, borders, the install command, and the ground of the one dark band (Jetstream).
- **Cold-front blue** (`cold` #1c57c9): server HTML, the H mark, Nowaki's own bars and lines, link underlines, focus ring.

### Secondary
- **Warm-front red** (`warm` #d3262b): browser JavaScript, the L mark, the selected radio, the demo's Like button. `warm-ink` #b01b22 is the text version (code keywords).

### Tertiary
- **Land** (`land` #e9e3a4): real land on the chart, the benchmark band, highlighted code, callouts, the Rust box. `land-pale` for hover and code on it.

### Neutral
- **Sea** (`sea` #bfe0ee): nav, hero, openers, docs mastheads, footer. `sea-pale` #e2f1f7 for inline code, table highlight and hover.
- **Bulletin paper** (`paper` #fbfdfe): the reading ground, bulletins, code plates.
- **Text**: `body` #24395c, `muted` #435b7d (at least 4.9:1 on sea).
- **Isobar** (`iso` #2b4d86): contour lines and neutral quantities.
- **Off** (`off` #7896ad, `off-on-land` #8b823c): the other frameworks in charts.
- **Rule** (`rule`): 1px separators. Section and table tops use 2px ink.

### Named Rules
**The Two Signals Rule.** Blue and red mean server and browser. Don't use either as decoration or for success and error.
**The One Storm Rule.** Dense rings appear only where a real amount of JavaScript is drawn.

## Typography

**Display Font:** Barlow Semi Condensed 600/700. **Body Font:** Barlow 400/500/600. **Mono Font:** Overpass Mono. Latin subsets, self-hosted (`assets/fonts/`, OFL). Japanese uses the system gothic.

**Character:** road-sign and chart-room lettering: narrow, blunt, legible at a distance. Mono is for literal code, commands and file names only, never for labels.

### Hierarchy
- **Display** (700, up to 5.75rem, 0.94): the landing headline.
- **Reading** (700, min(20vw, 40svh), 31vw on phones): the KB figure over the pinned chart. Nowhere else.
- **Page title** (700, up to 5.2rem): openers. Docs titles stop at 3.7rem.
- **Headline** (700, up to 3.9rem on the landing, 3rem on inner pages, 1.9rem in docs).
- **Title** (700, 1.3 to 1.5rem): h3, row terms, bar group names.
- **Body** (400, 17px / 1.6; Japanese 16px / 1.8): at most about 43rem per line.
- **Small** (0.86 to 0.95rem): notes and sources, in `muted`.

### Named Rules
**The Halo Rule.** Text on the sea carries a sea-coloured outline (`paint-order: stroke fill; -webkit-text-stroke: 9px var(--sea)`) so isobars stop before the letters, as on a printed chart. Links get 5px and nav items 8px. Turn it off inside bulletins. Forced colours drop it (`lib/style.ts`), because they paint it in the colour of the text.
**The Japanese Rule.** Japanese headings are gothic, line height 1.35, no negative tracking, no closing 。. The English tagline keeps `lang="en"`. Lines break with `word-break: auto-phrase`; `keep-all` plus `<wbr>` covers headings elsewhere.
**No Label Rule.** No small label sits above a heading.

## Layout

- Full-bleed bands on a `--gutter` of clamp(18px, 2.8vw, 40px), capped at 1440px of content.
- A section opens with a 7fr / 5fr row: heading left, lead and link right, aligned at the top.
- Lists, tables and rows sit on rules, not in cards. A box (2px ink) is a bulletin, a code plate or a runtime.
- Landing order: chart and storm (pinned, about 3.5 screens of scroll), when each part lands, this page's weight, Jetstream (ink band), build, benchmarks (land band), outlook, high pressure.
- Docs: 248px chapter list on paper, sea masthead, reading column of 52rem, "On this page" from 1240px up. Below that it folds into a `<details>`, and below 860px the chapter list does too.
- Breakpoints: nav 1080 / 820 / 520; hero stacks at 900; sections at 900; rows at 760.

## Elevation & Depth

None. No shadows, blur or overlays. Depth is print order: sea, land, isobars, fronts, marks, then a bulletin pasted on top. Hierarchy comes from band colour and rule weight.

## Shapes

Square corners everywhere. Curves belong to the weather only: isobars, coast, front semicircles, weather circles, radio buttons, and the mark's red semicircle. Borders are 2px ink or 1px rule.

The mark (`assets/nowaki-mark.svg`) is an N whose diagonal is a front, with one blue triangle and one red semicircle. The wordmark is "Nowaki" in the display face.

## Components

### Chart (signature, `components/Chart.tsx`)
Server-rendered, 1440 × 900, right-anchored. The map, the ambient isobars and the fronts are inline SVG. Kyushu and the Ryukyus come from Natural Earth 10m (`scripts/make-coast.mjs` writes `lib/coast.ts`). Each reading of the low is a picture of its own: `rings(n)` in `lib/chart.ts` writes an SVG with exactly n rings, and `lib/storm.ts` sets it as a background. Ring k has the same shape in every picture, so two pictures overlay line for line. The bulletin's radio (`:has()`) shows one of them: more rings close in from outside, fewer open from the centre, and the last picture leaves. Ambient isobars outside the low are 1px at 38%, so the counted rings are the only dark lines.

### The storm (signature motion)
The chart pins to the screen and the scroll takes it through the five measured readings, lightest first: 8.7, 9.9, 40.0, 80.4, 141.5 KB. It rests on each exact value while the name is on screen. The rings wind up into a typhoon and the fronts close. Between two readings the number is the ring that is passing the edge of the low, so it always counts what is drawn. `stormOf()` in `lib/storm.ts` writes the pictures and keyframes from the benchmark file, so a new measurement needs no design work. The caption carries the router note. The layer repeats the bulletin as a picture and is `aria-hidden`.

### The cold-front sheet
The next section is paper with a cold front on its top edge, and it slides over the pinned chart: HTML arriving. On phones the bulletin rises over the chart first, so its switch redraws a chart you can see.

### Sea and Front
`Sea` draws isobars from a string seed, so every docs page and opener has its own stable field, with H and "This page: 0 KB JS" in the innermost ring. `Front` is the cold, warm or stationary line. Openers carry a front only when the page is about it: Jetstream is stationary, Architecture is cold.

### Bulletin
White box, 2px ink border, square. Holds the pressure switch.

### Buttons and links
- **Buttons:** 44px, 2px ink border. Solid is ink and turns blue on hover; outline fills with ink.
- **Text link:** weight 600, 2px blue underline, 4px on hover.
- **Focus:** 3px blue outline, offset 3px; white on the ink band.

### Install command
64px ink bar in mono with a sea "copy" block that turns land-yellow when copied. The only island on the site. Pages without islands show it as plain text (`copybar--static`).

### Meteogram ("when each part lands")
One row per part of the page, one column per moment. A dashed line waits, then the front starts in the column where the code runs.

### Weight ledger
Files of the real build with a 4px bar for each share; the island itself is red.

### Jetstream demo
A checkbox drives the round trip in CSS: red packet up, state changes, blue packet down, then the count. The five steps light up in order. The copy says it is simulated.

### Measured bars
Label and value above a square bar, drawn to scale, sorted best first. Nowaki is blue, the others are `off`. On the landing four radios switch the metric.

### Supported by Ungrange (`components/Support.tsx`)
"Supported by" and the Ungrange wordmark, one line, in ink on sea, linked to ungrange.com. Bottom left of the landing chart and at the end of every footer. English in both languages. One flat colour, 13px high, never redrawn or animated on its own.

### Tables, code, docs
- Tables start with a 2px ink rule, then 1px rows; Nowaki's column is `sea-pale`.
- Code plates are paper with a 2px ink border: keywords `warm-ink`, strings `cold`, comments `muted`, highlight on `land`. Synced Markdown arrives with GitHub's inline colours; `lib/docs-style.ts` maps them.
- The current chapter is a sea block, not a side stripe. Callouts are land blocks.

### Motion
One authored moment, the storm, and short moves that each show an amount or a direction the text is about.

| Where | What moves | Timeline |
|---|---|---|
| Landing chart | Headline blown west, bulletin shoved east, then the storm | `--chart`; lengths `--lead`, `--run`, `--cover` on `.hero` |
| When each part lands | One line crosses the rows; each front starts as it passes | `--mg` |
| This page's weight, bars, line plots | Drawn from zero to the measured length | `--li`, `--bn`, `--bars`, `--sc` |
| Jetstream | Browser and server come in from west and east; the stationary front forms where they meet | `--jd` |
| Sequence and system diagrams | Each message crosses to the other lane | `--hop`, `--sys` |
| Openers and closing band | Isobars spread from the high on load and open out on scroll; in the closing band they close in to the finished drawing | `--xo`, `--end` |
| Page change | A cold front moves east; the old page is cut along its triangles (0.6 s) | view transition |

On load the rings open once and the fronts sweep in (1.3 to 2 s). Changing the framework changes the rings in 0.9 s. The docs do not move.

**The Weather Time Rule.** Scroll moves time or pressure. No fade or rise that means nothing.
**The Drawn Once Rule.** While it moves, the chart is never drawn again: a frame only zooms, turns, shifts or fades a finished picture. The first version moved the 141 rings themselves and kept three to five cores busy in Firefox.
**The Finished Drawing Rule.** Every scroll rule sits inside `MOTION` (`lib/motion-style.ts`): screen only, `prefers-reduced-motion: no-preference`, `@supports (animation-timeline: view())`. Without it the visitor gets the static page at its normal length, with every value drawn.
**The Early End Rule.** A bar, line or figure is fully drawn by about the middle of the screen, so nobody reads a half-drawn value. Only the storm and the meteogram take longer: there the scroll is the subject.

Practical notes, all measured in Chrome 159, WebKit 27 and Firefox 162:
- Put the animated selector under the element that owns the timeline (`.hero :is(…)`). Chrome also resolved `--chart` outside its `timeline-scope`, and a class shared with the closing band kept its install command off screen.
- Measure the CPU of all the browser's processes and threads, not only the frame time. The first storm looked smooth in Chrome while Firefox painted it on every core.
- Firefox draws a flat picture again whenever its 2D scale changes, but one with any depth only once. So zooms and skews carry a pixel of depth (`perspective(1000px) translateZ(-1px) scale(…)`) and lose it at rest (`translateZ(0) scale(1)`), where the picture must be crisp. Inline SVG doesn't benefit; use a background image.
- Don't zoom with `translateZ` alone. WebKit ignores it in snapshots (page transitions, screenshots) and draws the picture in the wrong place.
- One animation per property on each element, or Chrome moves the layer on the main thread. That is why the map zooms in with `scale` and out with `transform`, and why each low sits in two boxes.
- Below 780px of height the headline scrolls away instead of being blown; at 900px of width and less the chart follows the copy, in a taller frame; a phone on its side gets the whole chart.

## Do's and Don'ts

### Do:
- **Do** draw amounts to scale and compute them from the build or the benchmark files.
- **Do** reuse the marks with the meanings in the table above.
- **Do** give a new page its own `Sea` seed, and a front only if the page is about one.
- **Do** keep every page readable at 320px and with motion off.
- **Do** check, after a motion change, that every text is fully visible at some scroll position in all three engines.

### Don't:
- **Don't** add cards, shadows, gradients, glass or rounded corners.
- **Don't** use a side stripe, a badge above a heading, or section numbers. Numbers are for real sequences.
- **Don't** set labels or prose in mono.
- **Don't** put isobars behind long text; the reading ground is paper.
- **Don't** add client JavaScript for a visual effect.
- **Don't** animate the docs, or pin a second section on the landing.
- **Don't** name a CSS variable `--p`.
