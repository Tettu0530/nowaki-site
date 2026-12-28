// The site's base styles: fonts, tokens, base elements, and the parts every page shares (nav,
// footer, buttons, the install command, bulletins, tables, bars, code plates). Plain CSS, inlined
// by each page. The world is a printed surface weather chart; see DESIGN.md.
import b400 from "../assets/fonts/Barlow-400.woff2";
import b500 from "../assets/fonts/Barlow-500.woff2";
import b600 from "../assets/fonts/Barlow-600.woff2";
import c600 from "../assets/fonts/BarlowSemiCondensed-600.woff2";
import c700 from "../assets/fonts/BarlowSemiCondensed-700.woff2";
import mono from "../assets/fonts/OverpassMono-Variable.woff2";
import faviconUrl from "../assets/favicon.svg";
import markUrl from "../assets/nowaki-mark.svg";
import { FRONT_PASS_CSS } from "./motion-style.ts";

/** The Nowaki mark: an N whose diagonal is a stationary front (one triangle, one semicircle). */
export const MARK_URL = markUrl;

export const FAVICON = `<link rel="icon" type="image/svg+xml" href="${faviconUrl}" />`;
export const THEME_COLOR = `<meta name="theme-color" content="#bfe0ee" />`;

export const FONT_PRELOADS = `
<link rel="preload" href="${c700}" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="${b400}" as="font" type="font/woff2" crossorigin />`;

const LATIN = "unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const face = (family: string, url: string, weight: string) =>
  `@font-face{font-family:"${family}";src:url("${url}") format("woff2");font-weight:${weight};font-display:swap;${LATIN}}`;

export const BASE_CSS = `
${face("Barlow", b400, "400")}
${face("Barlow", b500, "500")}
${face("Barlow", b600, "600")}
${face("Barlow Semi Condensed", c600, "600")}
${face("Barlow Semi Condensed", c700, "700")}
${face("Overpass Mono", mono, "400 700")}

:root{
  --sea:#bfe0ee;--sea-pale:#e2f1f7;--land:#e9e3a4;--paper:#fbfdfe;
  --ink:#10264a;--body:#24395c;--muted:#435b7d;
  --cold:#1c57c9;--warm:#d3262b;--warm-ink:#b01b22;--iso:#2b4d86;
  --rule:rgb(16 38 74 / .22);--off:#7896ad;
  --deep:#10264a;--deep-body:#c9dcec;
  --display:"Barlow Semi Condensed","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif;
  --text:"Barlow","Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",system-ui,sans-serif;
  --mono:"Overpass Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  --gutter:max(clamp(18px,2.8vw,40px),calc((100vw - 1440px) / 2 + 40px));
  --ease:cubic-bezier(.16,1,.3,1);
  color-scheme:light;
}
*,*::before,*::after{box-sizing:border-box}
html{background:var(--paper);-webkit-text-size-adjust:100%;scroll-padding-top:24px;scrollbar-color:var(--iso) var(--sea-pale)}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
body{margin:0;color:var(--body);font:400 17px/1.6 var(--text);overflow-x:clip}
body:lang(ja){font-size:16px;line-height:1.8}
h1,h2,h3,h4{margin:0;color:var(--ink);font-family:var(--display);font-weight:700;text-wrap:balance}
h1,h2{letter-spacing:-.02em;line-height:1}
h3,h4{line-height:1.2}
:lang(ja) :is(h1,h2,h3,h4):not([lang="en"]){letter-spacing:0;line-height:1.35}
:lang(ja){word-break:auto-phrase;line-break:strict}
/* auto-phrase is Chromium-only. Elsewhere Japanese headings break only at spaces, punctuation
   and <wbr>; overflow-wrap is the narrow-screen escape. */
@supports not (word-break:auto-phrase){:lang(ja) :is(h1,h2,h3){word-break:keep-all;overflow-wrap:anywhere}}
p{margin:0;text-wrap:pretty}
ul,ol,dl,dd,figure,fieldset{margin:0;padding:0;border:0}
ul,ol{list-style:none}
a{color:inherit;text-decoration:none}
code,pre{font-family:var(--mono);font-variant-ligatures:none}
:where(p,li,td,th,dt,dd) code{white-space:nowrap;font-size:.9em;font-weight:500;color:var(--ink);background:var(--sea-pale);padding:.1em .34em}
::selection{background:var(--ink);color:#fff}
:focus-visible{outline:3px solid var(--cold);outline-offset:3px}
.skip{position:absolute;left:12px;top:-80px;z-index:50;background:var(--ink);color:#fff;padding:10px 16px;font-weight:600}
.skip:focus{top:12px}
.wrap{padding-inline:var(--gutter)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tlink{color:var(--ink);font-weight:600;text-decoration:underline;text-decoration-color:var(--cold);text-decoration-thickness:2px;text-underline-offset:.26em;transition:text-decoration-thickness .15s}
.tlink:hover{text-decoration-thickness:4px}
.nb{white-space:nowrap}
/* Links and nav items on the sea interrupt the isobars, like the headings do. */
:is(.hero,.xo,.end,.lost,.mast) p :is(a,b,strong,code){position:relative}
:is(.nav,.hero,.xo,.end,.lost,.mast) :is(.nav__links > a:not(.btn),.lang a,.brand,.hero__cta > .tlink,.xo__cta > .tlink,.end__cta > .tlink){paint-order:stroke fill;-webkit-text-stroke:8px var(--sea)}
:is(.hero__cta,.xo__cta,.end__cta) > .tlink{-webkit-text-stroke-width:5px!important;text-underline-offset:.38em}
/* Forced colours paint the halo in the colour of the text, which would fill the letters in. */
@media (forced-colors:active){:root:root:root *{-webkit-text-stroke-width:0!important}}
.arrow{display:inline-block;vertical-align:-.08em;margin-left:.4em;flex:none}

/* ---------- nav ---------- */
.nav{position:relative;z-index:20;background:var(--sea);color:var(--ink)}
.nav__in{min-height:76px;display:flex;align-items:center;gap:20px}
.brand{display:inline-flex;align-items:center;gap:10px;white-space:nowrap;color:var(--ink);font:700 1.6rem/1 var(--display);letter-spacing:-.015em}
.brand img{width:30px;height:30px}
.nav__links{margin-left:auto;display:flex;align-items:center;gap:clamp(16px,2.1vw,32px);font-weight:500}
.nav__links a{white-space:nowrap}
.nav__links > a:not(.btn),.lang a,.menu__panel a{text-decoration:underline transparent;text-decoration-thickness:3px;text-underline-offset:.4em;transition:text-decoration-color .15s}
.nav__links > a:not(.btn):hover,.lang a:hover{text-decoration-color:var(--ink)}
.nav__links a[aria-current]:not(.btn){text-decoration-color:var(--cold)}
.lang{display:flex;gap:14px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border:2px solid var(--ink);background:transparent;color:var(--ink);font:600 1rem/1.1 var(--text);white-space:nowrap;transition:background .15s,color .15s}
.btn:hover{background:var(--ink);color:#fff}
.lost .btn{background:var(--sea)}
.btn.btn--solid,.lost .btn:hover{background:var(--ink);color:#fff}
.btn.btn--solid:hover{background:var(--cold);border-color:var(--cold)}
.menu{display:none;position:relative}
.menu summary{list-style:none;display:grid;place-items:center;width:44px;height:44px;border:2px solid var(--ink);background:var(--sea);cursor:pointer}
.menu summary::-webkit-details-marker{display:none}
.menu[open] summary{background:var(--ink);color:#fff}
.menu__panel{position:absolute;right:0;top:52px;min-width:230px;display:flex;flex-direction:column;padding:8px 0;border:2px solid var(--ink);background:var(--paper)}
.menu__panel > a,.menu__lang a{padding:10px 18px}
.menu__panel > a:hover,.menu__lang a:hover{background:var(--sea-pale)}
.menu__lang{display:none;border-top:1px solid var(--rule);margin-top:8px;padding-top:8px}
@media (max-width:1080px){.nav__links .hide-md{display:none}.menu{display:block}}
@media (min-width:821px){.menu__panel .menu__sm{display:none}}
@media (max-width:820px){.nav__links .hide-sm{display:none}}
@media (max-width:520px){.nav__in{min-height:68px}.nav__links{gap:12px}.nav__links > .lang{display:none}.menu__lang{display:flex}.brand{font-size:1.45rem}.nav .btn{padding:0 13px;font-size:.95rem}}

/* ---------- the install command: a primary control ---------- */
.copybar{display:inline-flex;align-items:center;gap:.7em;max-width:100%;min-height:64px;padding:0 10px 0 22px;border:0;background:var(--ink);color:#fff;font:500 1.22rem/1.2 var(--mono);text-align:left;cursor:pointer;transition:background .15s}
.copybar:hover{background:#1b3a6d}
.copybar__prompt{color:var(--sea)}
.copybar .copybar__cmd{padding:0;background:none;color:inherit;font:inherit;min-width:0;overflow-wrap:anywhere}
.copybar__state{margin-left:.5em;min-width:5.2em;min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:0 12px;background:var(--sea);color:var(--ink);font:600 .95rem/1 var(--text)}
.copybar[data-copied] .copybar__state{background:var(--land)}
.copybar--static{cursor:text;padding-right:22px}
.copybar--static:hover{background:var(--ink)}
@media (max-width:1040px){.copybar{font-size:1.05rem;padding-left:16px}.copybar__cmd{white-space:nowrap}}
@media (max-width:520px){.copybar{width:100%;gap:.5em;font-size:clamp(.72rem,3.75vw,1.02rem);padding-left:12px;min-height:60px}.copybar__cmd{white-space:nowrap}.copybar__state{margin-left:auto;min-width:3.9em;padding:0 6px}.copybar--static{width:auto}}

/* ---------- charts: isobars and fronts ---------- */
.iso{fill:none;stroke:var(--iso);stroke-width:1.3}
/* Open water behind a band or a masthead: a picture of isobars and, over it, the mark. */
.sea{position:absolute;inset:0;z-index:-1}
.sea > *{position:absolute;inset:0;width:100%;height:100%;transform-origin:var(--ox) var(--oy)}
.sea i{background-size:100% 100%;background-repeat:no-repeat;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.fr{display:block;overflow:hidden}
.fr__c{fill:var(--cold)}.fr__w{fill:var(--warm)}
.fr__l{fill:none;stroke-width:4;stroke:var(--cold)}
.fr--warm .fr__l{stroke:var(--warm)}
.fr--still .fr__l2{fill:none;stroke-width:4;stroke:var(--warm);stroke-dasharray:var(--dash,84 84);stroke-dashoffset:var(--off0,0)}

/* ---------- bulletin box ---------- */
.bul{background:var(--paper);border:2px solid var(--ink);color:var(--body)}

/* ---------- code ---------- */
.plate{min-width:0;background:var(--paper);border:2px solid var(--ink);color:var(--ink)}
.plate__file{padding:9px 18px;border-bottom:1px solid var(--rule);font:500 .86rem/1.4 var(--mono);color:var(--muted)}
.plate pre{margin:0;padding:18px;overflow-x:auto;font-size:.9rem;line-height:1.7;tab-size:2}
.plate .c{color:var(--muted)}.plate .k{color:var(--warm-ink)}.plate .s{color:var(--cold)}.plate .h{background:var(--land);color:var(--ink);font-weight:600;padding:.1em 0}

/* ---------- tables ---------- */
.xt{overflow-x:auto;border-top:2px solid var(--ink)}
.xt table{width:100%;min-width:560px;border-collapse:collapse}
.xt :is(th,td){padding:14px 24px 14px 0;text-align:left;vertical-align:top;border-bottom:1px solid var(--rule)}
.xt thead th{font-weight:600;color:var(--muted);font-size:.95rem}
.xt tbody th{font-weight:600;color:var(--ink);width:30%}
.xt .is-n{background:var(--sea-pale);color:var(--ink);font-weight:600;padding-left:16px}
.xt .is-n + *{padding-left:24px}
.xt__v{display:flex;gap:10px}
.wx{flex:none;width:.95em;height:.95em;margin-top:.33em}

/* ---------- measured bars ---------- */
.bar{display:grid;grid-template-columns:1fr auto;gap:2px 16px;align-items:baseline}
.bar__label{color:var(--body)}
.bar__label small{font-size:.86em;color:var(--muted)}
.bar__val{font:600 1.02rem/1.3 var(--display);font-variant-numeric:tabular-nums;color:var(--body)}
.bar.is-us :is(.bar__label,.bar__val){color:var(--ink);font-weight:700}
.bar__track{grid-column:1/-1;height:12px;background:linear-gradient(var(--rule),var(--rule)) 0 100%/100% 1px no-repeat}
.bar__fill{height:100%;background:var(--off)}
.bar.is-us .bar__fill{background:var(--cold)}

/* ---------- the supporter's credit ---------- */
.by{line-height:1;color:var(--ink)}
.by a{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 11px;min-height:44px;font-size:.98rem;font-weight:500;line-height:1.2;text-decoration:underline transparent;text-decoration-thickness:2px;text-underline-offset:.3em;transition:text-decoration-color .15s}
.by a:hover{text-decoration-color:var(--ink)}
.by svg{flex:none;width:167px;height:13px}

/* ---------- footer ---------- */
.foot{border-top:2px solid var(--ink);background:var(--sea);color:var(--body);padding:56px 0 40px}
.foot__top{display:flex;flex-wrap:wrap;gap:32px clamp(40px,8vw,120px);justify-content:space-between}
.foot__top p{margin-top:14px;max-width:38ch}
.foot nav{display:grid;grid-template-columns:repeat(4,auto);gap:10px clamp(24px,4vw,56px);font-weight:500;color:var(--ink);align-content:start}
.foot nav a{text-decoration:underline transparent;text-decoration-thickness:2px;text-underline-offset:.3em;transition:text-decoration-color .15s}
.foot nav a:hover{text-decoration-color:var(--ink)}
.foot__legal{display:flex;flex-wrap:wrap;gap:6px 28px;margin-top:48px;padding-top:18px;border-top:2px solid var(--ink);color:var(--ink);font-weight:500}
.foot__legal > *{text-wrap:balance}
.foot__by{margin-left:auto}
@media (max-width:820px){.foot__by{margin-left:0;flex-basis:100%}}
.foot__tm{margin-top:12px;font-size:.86rem;line-height:1.6;max-width:110ch;color:var(--muted)}
@media (max-width:820px){.foot nav{grid-template-columns:repeat(2,auto);justify-content:start}}

@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
${FRONT_PASS_CSS}`;
