// Docs styles on the shared base (DESIGN.md): the chart is the frame (nav, masthead), the page is
// plain paper. Zero client JS.
import { BASE_CSS, FAVICON, FONT_PRELOADS, THEME_COLOR } from "./style.ts";

const DOCS_CSS = `
.docs{--pad:clamp(20px,4vw,64px);display:grid;grid-template-columns:calc(var(--gutter) + 248px) minmax(0,1fr)}
.nav{border-bottom:2px solid var(--ink)}
.side{position:sticky;top:0;align-self:start;height:100vh;overflow:auto;padding:26px 18px 40px var(--gutter);border-right:1px solid var(--rule);font-size:.98rem;line-height:1.35;scrollbar-width:thin}
.chapters{margin:0 0 22px}
.chapters__title{margin:0 0 6px;padding-bottom:6px;border-bottom:2px solid var(--ink);color:var(--ink);font:700 1.1rem/1.2 var(--display)}
.chapters a{display:block;padding:6px 10px;margin-left:-10px;color:var(--body);overflow-wrap:anywhere}
.chapters a:hover{background:var(--sea-pale);color:var(--ink)}
.chapters a[aria-current]{background:var(--sea);color:var(--ink);font-weight:600}
.chapters .mono{font:500 .88rem/1.45 var(--mono)}
.side__ext{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:.94rem}
.side > details{display:none}

.doc{min-width:0}
.mast{position:relative;isolation:isolate;overflow:hidden;min-height:250px;padding:26px var(--gutter) 34px var(--pad);background:var(--sea);display:flex;flex-direction:column}
.mast .sea{position:absolute;inset:0;z-index:-1;width:100%;height:100%}
.mast text{font:700 60px var(--display);fill:var(--cold);paint-order:stroke;stroke:var(--sea);stroke-width:10}
.mast text + text{font-size:22px;fill:var(--ink)}
.crumb{display:flex;gap:10px;color:var(--ink);font-weight:500;margin-bottom:auto;padding-bottom:40px}
.crumb a{text-decoration:underline;text-decoration-color:var(--cold);text-underline-offset:.25em}
.crumb span::before{content:"/";margin-right:10px;color:var(--muted)}
.mast h1{max-width:15em;font-size:clamp(2.3rem,1.5rem + 2.4vw,3.7rem);line-height:1.02}
.mast h1 code{font-size:.8em;font-weight:600;letter-spacing:-.03em;overflow-wrap:anywhere}
.mast :is(h1,.mast__lead,.crumb){paint-order:stroke fill;-webkit-text-stroke:8px var(--sea)}
.mast__lead{margin-top:14px;max-width:42em;color:var(--ink);font-size:1.05rem;line-height:1.5}
.mast__lead a{text-decoration:underline;text-decoration-color:var(--cold);text-underline-offset:.25em}

.cols{padding:34px var(--gutter) 40px var(--pad)}
.cols.has-toc{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:0 clamp(32px,4vw,72px)}
.toc--side{order:2;position:sticky;top:26px;align-self:start;max-height:calc(100vh - 52px);overflow:auto;font-size:.94rem;line-height:1.35;scrollbar-width:thin}
.toc--side h2{padding-bottom:6px;border-bottom:2px solid var(--ink);font-size:1.1rem;letter-spacing:0;line-height:1.2}
.toc li{border-bottom:1px solid var(--rule)}
.toc a{display:block;padding:8px 0;color:var(--body);overflow-wrap:anywhere}
.toc a:hover{color:var(--ink);text-decoration:underline;text-decoration-color:var(--cold);text-decoration-thickness:2px;text-underline-offset:.25em}
.toc--fold{display:none}
.toc--fold summary,.side summary{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:52px;cursor:pointer;list-style:none;color:var(--ink);font-weight:600}
.toc--fold summary::-webkit-details-marker,.side summary::-webkit-details-marker{display:none}
.toc--fold summary::after,.side summary::after{content:"";flex:none;width:10px;height:10px;margin-right:4px;border:solid var(--ink);border-width:0 3px 3px 0;transform:translateY(-3px) rotate(45deg)}
.toc--fold[open] summary::after,.side details[open] summary::after{transform:translateY(3px) rotate(225deg)}

/* ---------- the reading column ---------- */
.md{min-width:0;max-width:52rem}
.md > :first-child{margin-top:0}
.md :is(p,li,blockquote){max-width:43rem}
.md p{margin:0 0 18px}
.md :is(h2,h3,h4){scroll-margin-top:24px}
.md h2{margin:58px 0 16px;padding-top:16px;border-top:2px solid var(--ink);font-size:1.9rem;line-height:1.12;letter-spacing:-.012em}
.md h3{margin:36px 0 10px;font-size:1.36rem}
.md h4{margin:26px 0 8px;font-size:1.12rem}
.md :is(h2,h3,h4) code{background:none;padding:0;font-size:.88em;font-weight:600;white-space:normal;overflow-wrap:anywhere}
.md .anchor{margin-left:.35em;color:var(--cold);opacity:0;font-weight:600}
.md .anchor::before{content:"#"}
.md :is(h2,h3,h4):hover .anchor,.md .anchor:focus-visible{opacity:1}
.md ul,.md ol{margin:0 0 20px;padding-left:1.25rem}
.md ul{list-style:disc}.md ol{list-style:decimal}
.md li{margin:7px 0}
.md li::marker{color:var(--cold)}
.md li > :is(ul,ol){margin-bottom:0}
.md :is(p,li,td,th,blockquote,.note) a{color:var(--ink);font-weight:500;text-decoration:underline;text-decoration-color:var(--cold);text-decoration-thickness:2px;text-underline-offset:.22em}
.md :is(p,li,td,th,blockquote,.note) a:hover{background:var(--sea-pale)}
.md strong{color:var(--ink);font-weight:600}
.md blockquote{margin:22px 0;padding:14px 18px;background:var(--land);color:var(--ink)}
.md blockquote > :last-child{margin-bottom:0}
.md blockquote code{background:#f6f2cb}
.md .note{margin:36px 0 0;padding:16px 20px;max-width:43rem;background:var(--land);color:var(--ink)}
.md hr{border:0;border-top:1px solid var(--rule);margin:36px 0}
.md img{max-width:100%;height:auto}
.md table{display:block;width:100%;margin:22px 0 28px;overflow-x:auto;border-collapse:collapse;border-top:2px solid var(--ink);font-size:.98rem;line-height:1.5}
.md :is(th,td){padding:11px 20px 11px 0;text-align:left;vertical-align:top;border-bottom:1px solid var(--rule)}
.md th{color:var(--ink);font-weight:600}
.md .plate{margin:20px 0 26px}
.md pre code{padding:0;background:none;color:inherit;font:inherit;white-space:pre}
/* Synced Markdown (comrak): GitHub light colours arrive inline (from rc.2 as light-dark(), which
   color-scheme:light resolves). The selectors match the hex and map it onto the plate's palette. */
.md pre[style]{margin:20px 0 26px;padding:18px;overflow-x:auto;background:var(--paper)!important;border:2px solid var(--ink);color:var(--ink);font-size:.9rem;line-height:1.7;tab-size:2}
.md pre span[style]{color:var(--ink)!important;font-style:normal!important;font-weight:400!important}
.md pre span[style*="#a71d5d"]{color:var(--warm-ink)!important}
.md pre span[style*="#183691"]{color:var(--cold)!important}
.md pre span[style*="#969896"]{color:var(--muted)!important}

.pager{display:grid;grid-template-columns:1fr 1fr;border-top:2px solid var(--ink);background:var(--sea-pale)}
.pager a{display:flex;flex-direction:column;gap:4px;padding:24px var(--pad) 28px;color:var(--ink);font:700 1.4rem/1.2 var(--display)}
.pager a + a,.pager span + a{border-left:1px solid var(--rule)}
.pager small{font:500 .95rem var(--text);color:var(--muted)}
.pager a:hover{background:var(--sea)}
.pager__next{text-align:right;align-items:flex-end;padding-right:var(--gutter)!important}

@media (max-width:1240px){
  .cols.has-toc{display:block}
  .toc--side{display:none}
  .toc--fold{display:block;max-width:52rem;margin-bottom:30px;border:solid var(--ink);border-width:2px 0}
  .toc--fold ul{padding-bottom:10px;border-top:1px solid var(--rule)}
}
@media (max-width:860px){
  .docs{grid-template-columns:minmax(0,1fr);--pad:var(--gutter)}
  .nav{border-bottom:0}
  .side{position:static;height:auto;overflow:visible;padding:0 var(--gutter);border:solid var(--ink);border-width:2px 0}
  .side > nav,.side__ext{display:none}
  .side > details{display:block}
  .side details[open]{padding-bottom:10px}
  .side details[open] summary{margin-bottom:14px}
  .side__here{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .side__here small{margin-right:10px;color:var(--muted);font-size:.95rem;font-weight:500}
  .chapters a{padding-block:10px}
  .mast{min-height:0}
  .mast .sea text{display:none}
  .crumb{padding-bottom:26px}
  .cols{padding-top:26px}
  .md h2{font-size:1.65rem;margin-top:44px}
  .md :is(p,li) code{white-space:normal;overflow-wrap:anywhere}
  .pager a{font-size:1.1rem;padding-inline:var(--gutter)}
}
`;

export const DOCS_HEAD = `
${THEME_COLOR}
${FAVICON}
${FONT_PRELOADS}
<style>${BASE_CSS}${DOCS_CSS}</style>`;
