// Motion shared by the landing and the explainer pages. Everything here is CSS: scroll-driven
// animations (animation-timeline) and view transitions. The static page is the default; motion is
// added only inside MOTION, so a browser without scroll timelines, a visitor who prefers reduced
// motion, and print all get the finished drawing. The docs don't load this file: they are for reading.

/** Opens the block that every scroll-driven rule sits in. Close it with "}}". */
export const MOTION = "@media screen and (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){";

// A page change is a cold front passing from west to east: HTML arriving from the server. The old
// page is cut along the front's triangles, the new one along its line, and the blue shows between.
const teeth = Array.from({ length: 9 }, (_, i) => {
  const y = 4 + i * 11.5;
  return `var(--x) calc(${y}% - 17px),calc(var(--x) + 23px) ${y}%,var(--x) calc(${y}% + 17px)`;
}).join(",");

/** In every page, docs included, so that a client navigation from the landing sweeps in too. */
export const FRONT_PASS_CSS = `
@property --vt{syntax:"<percentage>";inherits:false;initial-value:0%}
::view-transition{background:var(--cold)}
::view-transition-image-pair(root){isolation:auto}
::view-transition-old(root),::view-transition-new(root){animation:front-pass .6s cubic-bezier(.5,0,.2,1) both;mix-blend-mode:normal}
::view-transition-new(root){clip-path:inset(0 calc(100% - var(--vt)) 0 0)}
::view-transition-old(root){--x:calc(var(--vt) + 6px);clip-path:polygon(var(--x) 0,${teeth},var(--x) 100%,100% 100%,100% 0)}
@keyframes front-pass{from{--vt:-4%}to{--vt:102%}}
@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}
`;

export const MOTION_CSS = `
@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}
/* Fronts on the edge of a band, and anywhere else a front is a page-wide line, move with the scroll. */
.edge{position:absolute;z-index:1;left:0;top:-22px;width:100%;height:44px}
.edge--up{transform:scaleY(-1)}
.sea .iso path{vector-effect:non-scaling-stroke}
.sea :is(.iso,text){transform-origin:var(--ox) var(--oy)}
${MOTION}
  :is(.edge,.xo__front){view-timeline:--front block}
  :is(.edge,.xo__front) > g{animation:drift linear both;animation-timeline:--front}
  .end{view-timeline:--end block}
  .end .sea .iso{animation:calm linear both;animation-timeline:--end;animation-range:entry 0% cover 70%}
  .end .sea text{animation:settle linear both;animation-timeline:--end;animation-range:entry 0% cover 50%}
}}
@keyframes drift{from{transform:translateX(-336px)}to{transform:none}}
@keyframes run{from{transform:scaleX(0)}}
@keyframes wake{0%{background-size:0 100%;background-position:0 0}35%{background-size:100% 100%;background-position:0 0}36%,70%{background-size:100% 100%;background-position:100% 0}100%{background-size:0 100%;background-position:100% 0}}
/* The isobars end at the frame, so they only ever grow from their drawn size. */
@keyframes calm{to{transform:scale(2.1)}}
@keyframes settle{from{transform:scale(3)}}
`;
