// Landing styles (/ and /ja/). Every animation is CSS; the only script on the page is the copy button.
import { MOTION, MOTION_CSS } from "./motion-style.ts";

export const HOME_CSS = `${MOTION_CSS}
/* ---------- the chart ----------
   One map and, over it, layers that only ever zoom, turn and fade: the calm low (a picture per
   reading; the bulletin's radio shows one), the storm's pictures, the fronts, the mark. What
   depends on the readings is written by lib/storm.ts. --u is one unit of the 1440 x 900 chart,
   (1010, 470) the centre of the low, --d the size of a picture in those units. */
@property --tenths{syntax:"<integer>";inherits:true;initial-value:80}
@property --whole{syntax:"<integer>";inherits:true;initial-value:8}
@property --tenth{syntax:"<integer>";inherits:true;initial-value:0}
.hero{position:relative;background:var(--sea);overflow:hidden;overflow:clip;isolation:isolate}
.nav{background:none;margin-bottom:-76px}
.hero{padding-top:76px}
@media (max-width:520px){.nav{margin-bottom:-68px}.hero{padding-top:68px}}
.hero__track{position:absolute;inset:0;z-index:-1}
.hero__stage{position:absolute;inset:0;overflow:hidden;overflow:clip}
.storm,.gale{display:none}
.chart{position:absolute;inset:0;container-type:size;--u:max(100cqw / 1440,100cqh / 900)}
.ly{position:absolute;inset:0;width:100%;height:100%;transform-origin:calc(100% - 430*var(--u)) calc(50% + 20*var(--u))}
.chart__land{fill:var(--land);stroke:var(--ink);stroke-width:1.1;stroke-linejoin:round}
.chart__grid{fill:none;stroke:var(--ink);stroke-width:1;opacity:.2}
/* Ambient weather stays faint so that the counted rings, one per KB, are the only dark lines. */
.iso.chart__amb{stroke-width:1;opacity:.38}
.low i{--s:calc(var(--d)*var(--u));position:absolute;left:calc(100% - 430*var(--u) - var(--s)/2);top:calc(50% + 20*var(--u) - var(--s)/2);width:var(--s);height:var(--s);background-size:100% 100%;background-repeat:no-repeat;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.calm .low{transform:rotate(var(--spin))}
/* A lighter low than the chosen one waits inside its rings, at the zoom where the lines meet; a heavier
   one waits outside, no nearer than zoom 2.4. */
.lo{--z:-1px;opacity:0;visibility:hidden;transform:perspective(1000px) translateZ(var(--z)) scale(min(2.4,var(--at)/var(--pick)))}
:is(.chart__cold,.chart__warm) .fr__l{stroke-width:5}
.chart text{font-family:var(--display);font-weight:700;paint-order:stroke;stroke:var(--sea);stroke-width:14;stroke-linejoin:round}
.chart__l{font-size:84px;fill:var(--warm)}
.chart__kb{font-size:46px;fill:var(--ink);opacity:0}
@media (prefers-reduced-motion:no-preference){
  /* Another reading. More rings close in from outside and cover the last ones, which leave after that;
     fewer open from the centre while the last ones blow out at once. */
  .lo{transition:transform .9s var(--ease),opacity .35s calc(.3s*clamp(0,(var(--pick) - var(--at))*1000,1)),visibility 0s .9s}
  .calm .low{transition:transform .9s var(--ease);animation:open 1.7s var(--ease) backwards}
  .chart__cold,.chart__warm{animation:sweep 1.3s var(--ease) .3s backwards}
  .chart__cold{--from:inset(0 0 100% 100%)}
  .chart__warm{--from:inset(0 100% 0 0)}
}
@keyframes open{from{transform:rotate(-220deg) scale(0)}}
@keyframes sweep{from{clip-path:var(--from)}to{clip-path:inset(0)}}

.hero__in{position:relative;display:grid;grid-template-columns:minmax(0,1fr) clamp(390px,33vw,470px);gap:32px;align-items:end;min-height:clamp(690px,calc(100svh - 76px),max(900px,56vw));padding-bottom:36px}
.hero__copy{align-self:stretch;display:flex;flex-direction:column;align-items:flex-start;padding-top:clamp(28px,7.5vh,84px)}
.hero h1{font-size:clamp(3.1rem,6.4vw,5.75rem);line-height:.94;letter-spacing:-.025em}
.hero h1 span{display:block;white-space:nowrap}
.hero :is(h1,p){paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
.hero .fc p,.hero .hero__rel .tlink{-webkit-text-stroke:0}
.hero__sub{margin-top:26px;max-width:29em;font-size:1.18rem;line-height:1.5;color:var(--ink)}
:lang(ja) .hero__sub{font-size:1.04rem;line-height:1.8;max-width:30em}
.hero__cta{margin-top:30px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px}
.hero__rel{margin-top:20px;max-width:34em;font-size:1rem;color:var(--ink)}
.hero__rel b{font-weight:600}
.hero .hero__by{margin:auto 0 0 -8px;padding:22px 0 0;-webkit-text-stroke:0}
.hero__by a{padding:0 8px;background:var(--sea)}

.fc{padding:16px 20px 14px}
.fc h2{font-size:1.5rem;letter-spacing:-.01em;line-height:1.1}
.fc__lead{margin-top:4px;font-size:.98rem;line-height:1.45}
.fc fieldset{margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:0 22px}
.fc label{position:relative;display:flex;align-items:center;gap:10px;min-height:40px;border-top:1px solid var(--rule);cursor:pointer;color:var(--ink);font-weight:500;line-height:1.2}
.fc label b{margin-left:auto;font:600 1.05rem/1 var(--display);font-variant-numeric:tabular-nums}
.fc input{appearance:none;flex:none;width:18px;height:18px;margin:0;border:2px solid var(--ink);border-radius:50%;background:var(--paper);cursor:pointer;transition:box-shadow .15s}
.fc input:checked{background:var(--warm);box-shadow:inset 0 0 0 3px var(--paper)}
.fc label:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.25em}
.fc__note{margin-top:8px;padding-top:9px;border-top:1px solid var(--rule);font-size:.86rem;line-height:1.45;color:var(--muted)}

@media (max-width:900px){
  .hero{display:flex;flex-direction:column}
  .hero__track{position:relative;inset:auto;order:2;height:clamp(380px,62vw,560px);margin-top:8px}
  .hero__stage::after{content:"";position:absolute;inset:0 0 auto;height:90px;background:linear-gradient(var(--sea),rgb(191 224 238 / 0))}
  .hero__in{display:contents}
  .hero__copy{order:1;padding:24px var(--gutter) 0}
  .hero__fc{order:3;position:relative;z-index:1;padding:0 var(--gutter) 32px;margin-top:-28px}
  .chart text{stroke-width:18}
  .chart__l{font-size:120px}.chart__kb{font-size:68px;transform:translateX(34px)}
  .hero h1{font-size:clamp(3.1rem,8.6vw,5.75rem)}
}
@media (max-width:520px){
  .hero h1{font-size:clamp(2.2rem,12.5vw,3.6rem)}
  .hero__sub{font-size:1.08rem}
  .hero__fc{padding-inline:12px}
  .fc{padding:14px 14px 12px}
  .fc fieldset{gap:0 14px}
  .fc label{gap:7px;font-size:.96rem;min-height:44px}
  .fc label b{font-size:.98rem}
}
@media (max-width:360px){.fc fieldset{grid-template-columns:1fr}}

/* ---------- the storm: the chart is pinned and the scroll raises the reading ----------
   The track is --lead (the headline leaves, the camera moves in), --run (the five readings,
   lib/storm.ts) and --cover (what follows is drawn over the chart, and the storm blows out). */
.lands{position:relative}
${MOTION}
  .hero{--lead:46svh;--cap:calc(var(--lead) * .55);--run:250svh;--cover:100svh;--top:calc(var(--lead) + var(--run));--end:calc(var(--top) + var(--cover) * .8);timeline-scope:--chart}
  .hero__track{position:relative;inset:auto;height:calc(100svh + var(--lead) + var(--run) + var(--cover));view-timeline:--chart block;view-timeline-inset:0px}
  .hero__stage{position:sticky;inset:auto;top:0;height:100svh}
  /* Every property of a layer has one animation at a time, or the browser moves it on the main
     thread: hence scale to zoom in and transform to zoom out, and two boxes around each low. */
  .gale{display:block}
  .chart__map{animation:zoom linear both,unzoom linear forwards;animation-timeline:--chart;animation-range:contain 0% contain var(--lead),contain var(--top) contain var(--end)}
  .chart__cold{animation:sweep 1.3s var(--ease) .3s backwards,zoom linear both,cold-turn linear both,cold-back linear forwards}
  .chart__warm{animation:sweep 1.3s var(--ease) .3s backwards,zoom linear both,warm-turn linear both,warm-back linear forwards}
  .chart__cold,.chart__warm{animation-timeline:auto,--chart,--chart,--chart;animation-range:normal,contain 0% contain var(--lead),contain var(--lead) contain var(--top),contain var(--top) contain var(--end)}
  .calm{animation:calm-out linear,hide linear;animation-timeline:--chart;animation-range:contain 0% contain var(--lead),contain calc(var(--lead) * .6) contain calc(var(--top) + var(--cover) * .1)}
  .calm__in{animation:calm-in linear;animation-timeline:--chart;animation-range:contain var(--top) contain var(--end)}
  .gale{animation:gale-in linear both;animation-timeline:--chart;animation-range:contain 0% contain var(--lead)}
  .gale__in{animation:gale-out linear forwards;animation-timeline:--chart;animation-range:contain var(--top) contain var(--end)}
  /* A picture is there only while it can be seen: at most two at a time. */
  .st{visibility:hidden;animation-timeline:--chart;animation-timing-function:linear;animation-fill-mode:both,none;animation-range:contain var(--lead) contain var(--top),contain calc(var(--lead) + var(--run) * var(--from)) contain calc(var(--lead) + var(--run) * var(--to))}
  .st:first-child{animation-range:contain var(--lead) contain var(--top),contain 0% contain calc(var(--lead) + var(--run) * var(--to))}
  .st:last-child{animation-range:contain var(--lead) contain var(--top),contain calc(var(--lead) + var(--run) * var(--from)) contain var(--end)}
  .storm{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(28px,7svh,76px) var(--gutter) clamp(26px,5svh,56px);pointer-events:none;color:var(--ink)}
  .storm :is(p,small,.storm__name,.storm__kb){paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
  .storm p{max-width:19em;font:700 clamp(1.45rem,2.3vw,2.2rem)/1.1 var(--display);letter-spacing:-.015em;text-wrap:balance}
  :lang(ja) .storm p{max-width:21em;font-size:clamp(1.15rem,1.6vw,1.5rem);line-height:1.5;letter-spacing:0}
  @supports not (word-break:auto-phrase){:lang(ja) .storm :is(p,small){word-break:keep-all;overflow-wrap:anywhere}}
  .storm small{display:block;margin-top:10px;max-width:32em;font-size:.95rem;line-height:1.45;-webkit-text-stroke-width:12px}
  .storm__names{display:grid;justify-items:start}
  .storm__name{grid-area:1/1;white-space:nowrap;font:700 min(7.6vw,15svh)/1 var(--display);letter-spacing:-.025em}
  .storm__kb{--whole:calc((var(--tenths) - 4.5) / 10);--tenth:calc(var(--tenths) - 10 * var(--whole));display:flex;align-items:baseline;gap:.05em;margin-left:-.03em;font:700 min(20vw,40svh)/.86 var(--display);letter-spacing:-.045em;font-variant-numeric:tabular-nums}
  .storm .storm__kb{-webkit-text-stroke-width:16px}
  .storm__kb::before{counter-reset:whole var(--whole) tenth var(--tenth);content:counter(whole) "." counter(tenth)}
  .storm__kb b{font-size:.34em;letter-spacing:-.01em}
  .storm__cap{animation:drop linear both,fade-out linear forwards}
  .storm__kb{animation:rise linear both,tenths linear both,fade-out linear forwards}
  .storm__cap{animation-timeline:--chart;animation-range:contain var(--cap) contain var(--lead),contain var(--top) contain calc(var(--top) + var(--cover) * .22)}
  .storm__kb{animation-timeline:--chart;animation-range:contain calc(var(--lead) * .5) contain var(--lead),contain var(--lead) contain var(--top),contain var(--top) contain calc(var(--top) + var(--cover) * .22)}
  .storm__name{animation:gust-in linear both,gust-out linear forwards;animation-timeline:--chart;animation-range:contain calc(var(--lead) + var(--run) * var(--a)) contain calc(var(--lead) + var(--run) * var(--b)),contain calc(var(--lead) + var(--run) * var(--c)) contain calc(var(--lead) + var(--run) * var(--d))}

  @media (min-width:901px){
    .hero{display:grid;grid-template-columns:minmax(0,1fr)}
    .hero__track,.hero__in{grid-area:1/1}
    .hero__track{margin-top:-76px}
    .hero__in{align-self:start}
    /* The page itself arrives as a cold front, over the pinned chart. */
    .lands{z-index:1;margin-top:-100svh;background:var(--paper)}
  }
  /* Where the whole first screen fits, the wind takes it: the copy west, the bulletin east. */
  @media (min-width:901px) and (min-height:780px){
    .hero :is(h1 span,.hero__sub,.hero__cta,.hero__rel,.hero__by){animation:blown cubic-bezier(.55,0,.85,.55) both;animation-timeline:--chart;animation-range:contain calc(var(--i,3) * 2svh) contain calc(26svh + var(--i,3) * 4svh)}
    .hero__sub{--i:2.6}.hero__cta{--i:3.4}.hero__rel{--i:4.2}.hero__by{--i:4.8}
    .hero__fc{animation:shoved cubic-bezier(.55,0,.85,.55) both;animation-timeline:--chart;animation-range:contain 2svh contain 40svh}
  }
  /* On a shorter one it scrolls away as usual, and the caption waits until it has gone. */
  @media (min-width:901px) and (max-height:779px){.hero{--lead:830px;--cap:700px}}

  @media (max-width:900px){
    .hero{--lead:26svh;--run:230svh}
    .hero__track{margin-top:8px}
    .hero__stage::after{animation:fade-out linear both;animation-timeline:--chart;animation-range:entry 60% entry 100%}
    /* A tall frame of the same chart, with the low in the middle of the screen and its reading
       stacked under the mark, where it fits. */
    .chart{width:182.4svh;inset:auto;top:-14svh;left:calc(50vw - 127.9svh);height:114svh}
    .chart__l{font-size:84px;transform:translateY(-52px)}.chart__kb{font-size:42px;transform:translate(var(--dx),0)}
    .chart text{stroke-width:14}
    .storm{padding-block:22px max(26px,4svh)}
    .storm p{max-width:17em;font-size:clamp(1.3rem,5.4vw,2rem)}
    :lang(ja) .storm p{font-size:clamp(1.05rem,4.3vw,1.4rem)}
    .storm small{font-size:.88rem;max-width:30em}
    .storm__name{font-size:min(13vw,10svh)}
    .storm__kb{font-size:min(31vw,24svh)}
    .storm .storm__kb{-webkit-text-stroke-width:11px}
    /* The bulletin comes up over the pinned chart, so its switch redraws a chart you can see. */
    .hero__fc{display:grid;align-items:end;height:100svh;margin-top:-100svh;pointer-events:none}
    .hero__fc > *{pointer-events:auto}
  }
  /* A phone on its side is too wide for the tall frame: the whole chart, the bulletin west of it. */
  @media (max-width:900px) and (min-aspect-ratio:1/1){
    .chart{inset:0;width:100%;height:100%}
    .chart :is(.chart__l,.chart__kb){transform:none}
    .hero__fc > *{max-width:min(430px,54vw)}
  }
}}
@keyframes zoom{to{scale:1.22}}
@keyframes unzoom{to{transform:scale(.8197)}}
@keyframes hide{from,to{visibility:hidden}}
@keyframes on{from,to{visibility:visible}}
@keyframes calm-in{0%,20%{opacity:0;transform:perspective(1000px) translateZ(-1px) scale(.35)}to{transform:perspective(1000px) translateZ(0) scale(1)}}
@keyframes gale-out{from{transform:perspective(1000px) translateZ(0) scale(1) rotate(0)}70%{opacity:0}to{opacity:0;transform:perspective(1000px) translateZ(-1px) scale(2.7) rotate(-70deg)}}
/* A pixel of depth keeps Firefox from drawing the outlined text again at every angle of the skew. */
@keyframes blown{from{transform:perspective(1000px) translate3d(0,0,0) skewX(0)}to{transform:perspective(1000px) translate3d(-64vw,0,-1px) skewX(26deg)}}
@keyframes shoved{from{transform:perspective(1000px) translate3d(0,0,0) skewX(0)}to{transform:perspective(1000px) translate3d(118%,0,-1px) skewX(-6deg)}}
@keyframes drop{from{opacity:0;transform:translateY(-40px)}}
@keyframes rise{from{opacity:0;transform:translateY(45%)}}
@keyframes fade-out{to{opacity:0}}
@keyframes gust-in{from{opacity:0;transform:perspective(1000px) translate3d(52vw,0,-1px) skewX(30deg)}to{transform:perspective(1000px) translate3d(0,0,0) skewX(0)}}
@keyframes gust-out{from{transform:perspective(1000px) translate3d(0,0,0) skewX(0)}to{opacity:0;transform:perspective(1000px) translate3d(-60vw,0,-1px) skewX(30deg)}}

/* ---------- sections ---------- */
.sec{padding-block:clamp(72px,8vw,120px)}
.sec h2{font-size:clamp(2.3rem,4.3vw,3.9rem)}
:lang(ja) .sec h2{font-size:clamp(1.75rem,3.2vw,2.75rem)}
.sec__top{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:20px clamp(32px,6vw,96px);align-items:start;margin-bottom:clamp(36px,4.5vw,60px)}
.sec__top p{font-size:1.12rem;max-width:36em}
:lang(ja) .sec__top p{font-size:1rem}
.sec__top .tlink{display:inline-block;margin-top:14px}
@media (max-width:900px){.sec__top{grid-template-columns:minmax(0,1fr);align-items:start}}

/* ---------- when each part lands ---------- */
.mg{position:relative;border-top:2px solid var(--ink)}
.mg__row{display:grid;grid-template-columns:minmax(0,22rem) minmax(0,1fr);border-bottom:1px solid var(--rule)}
.mg__row > :first-child{padding:16px 24px 16px 0;color:var(--ink)}
.mg__row :is(code,b){display:block}
.mg__row code{font-size:1rem;font-weight:600;background:none;padding:0}
.mg__row small{display:block;margin-top:2px;font-size:.95rem;line-height:1.4;color:var(--muted)}
.mg__plot{position:relative;background:repeating-linear-gradient(90deg,var(--rule) 0 1px,transparent 1px 25%)}
.mg__run{position:absolute;inset:0}
.mg__run::before{content:"";position:absolute;left:0;top:50%;width:calc(var(--c) * 25%);border-top:2px dashed var(--iso)}
.mg__now{display:none}
.mg__plot svg{position:absolute;left:calc(var(--c) * 25%);top:50%;width:calc(100% - var(--c) * 25%);height:44px;margin-top:-22px}
.mg__head{color:var(--muted);font-weight:600;font-size:.95rem}
.mg__head > :first-child{padding-block:12px;color:inherit}
.mg__cols{display:grid;grid-template-columns:repeat(4,1fr)}
.mg__cols span{padding:12px 0 12px 10px;border-left:1px solid var(--rule)}
.mg__key{display:flex;flex-wrap:wrap;gap:10px 32px;margin-top:20px;font-size:.98rem}
.mg__key li{display:flex;align-items:center;gap:12px}
.mg__key svg{width:52px;height:26px;flex:none}
.mg__key .fr--still{width:100px}
@media (max-width:760px){.mg__key svg{width:100px}}
/* The scroll is time: one line crosses all five rows, and each front starts when it is passed. */
${MOTION}
  .mg{--t0:30%;--t1:34%;view-timeline:--mg block}
  .mg__run{animation:scan linear both;animation-timeline:--mg;animation-range:cover var(--t0) cover calc(var(--t0) + var(--t1))}
  .mg__now{display:block;position:absolute;inset:0 0 0 22rem;container-type:inline-size;pointer-events:none}
  .mg__now i{position:absolute;inset-block:0;left:-2px;width:4px;background:var(--ink);animation:now linear both;animation-timeline:--mg;animation-range:cover var(--t0) cover calc(var(--t0) + var(--t1))}
  .mg__row > :first-child > :is(code,b){width:fit-content;background:linear-gradient(var(--land),var(--land)) 0 0/0 100% no-repeat;animation:wake linear both;animation-timeline:--mg;animation-range:cover calc(var(--t0) + var(--t1) * var(--c,0) / 4) cover calc(var(--t0) + var(--t1) * (var(--c,0) / 4 + .5))}
  /* Stacked rows: the line crosses each plot, not the labels between them. */
  @media (max-width:760px){
    .mg{--t0:18%;--t1:42%}
    .mg__now{display:none}
    .mg__plot{container-type:inline-size}
    .mg__plot::after{content:"";position:absolute;inset-block:0;left:-1px;width:3px;background:var(--ink);animation:now linear both;animation-timeline:--mg;animation-range:cover var(--t0) cover calc(var(--t0) + var(--t1))}
  }
}}
@keyframes scan{from{clip-path:inset(-4px 100% -4px 0)}to{clip-path:inset(-4px 0 -4px 0)}}
@keyframes now{to{transform:translateX(100cqw)}}
@media (max-width:760px){
  .mg__row{grid-template-columns:minmax(0,1fr)}
  .mg__row > :first-child{padding:14px 0 0}
  .mg__plot{height:56px}
  .mg__head > :first-child{display:none}
  .mg__cols span{padding-left:6px;font-size:.88rem}
}

/* ---------- this page's weight ---------- */
.wt{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px clamp(32px,6vw,96px);margin-top:clamp(64px,7vw,104px)}
.wt h3{font-size:clamp(1.7rem,2.6vw,2.4rem);line-height:1.05;letter-spacing:-.015em}
:lang(ja) .wt h3{font-size:clamp(1.4rem,2.1vw,1.85rem)}
.wt p{margin-top:16px;max-width:34em}
.wt__list{border-top:2px solid var(--ink)}
.wt__list li{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 20px;padding:11px 0;border-bottom:1px solid var(--rule)}
.wt__list li::after{content:"";position:absolute;left:0;bottom:-1px;height:4px;width:calc(var(--s) * 100%);background:var(--iso)}
.wt__list code{grid-column:1;font-size:.86rem;font-weight:400;color:var(--muted);background:none;padding:0;white-space:normal}
.wt__list b{grid-column:2;grid-row:1;font:600 1.1rem/1.45 var(--display);font-variant-numeric:tabular-nums;color:var(--ink)}
.wt__list .is-isl::after{background:var(--warm)}
.wt__list .is-total{color:var(--ink);font-weight:600}
.wt__list .is-total::after,.wt__list .is-later::after{display:none}
.wt__list .is-total b{font-size:1.5rem;font-weight:700}
.wt__list .is-later{border:0;color:var(--muted);font-size:.95rem}
.wt__list .is-later b{color:var(--muted)}
@media (max-width:900px){.wt{grid-template-columns:minmax(0,1fr)}}
${MOTION}.wt__list li{view-timeline:--li block}.wt__list li::after{transform-origin:0 0;animation:run linear both;animation-timeline:--li;animation-range:entry 0% cover 34%}}}

/* ---------- Jetstream: a stationary front ---------- */
.jet{position:relative;overflow-x:clip;background:var(--deep);color:var(--deep-body)}
.jet :is(h2,h3){color:#fff}
.jet .tlink{color:#fff;text-decoration-color:var(--sea)}
.jet :focus-visible{outline-color:#fff}
.jd{position:relative;display:grid;grid-template-columns:minmax(0,17rem) minmax(0,1fr) minmax(0,17rem);align-items:center;gap:0 28px}
.jd__t{position:absolute;opacity:0;width:1px;height:1px}
.jd__z{min-height:230px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:18px;padding:22px;border:2px solid var(--sea)}
.jd__z h3{font-size:1.5rem}
.jd__z p{font-size:.98rem;line-height:1.45}
.jd__btn{display:inline-flex;align-items:center;gap:12px;min-height:56px;padding:0 24px;background:var(--warm);color:#fff;font:600 1.3rem/1 var(--display);cursor:pointer;user-select:none;transition:background .15s}
.jd__btn:hover{background:#b91d22}
.jd__t:focus-visible ~ .jd__z .jd__btn{outline:3px solid #fff;outline-offset:3px}
.jd .jd__state{padding:0;white-space:nowrap;font:500 1.2rem/1 var(--mono);color:#fff;background:none}
.sw{display:inline-grid;white-space:nowrap}.sw > *{grid-area:1/1;transition:opacity .15s var(--at,2.1s)}
.sw > *{transition:opacity .15s var(--at,2.1s),visibility 0s var(--at,2.1s)}
.sw .on{opacity:0;visibility:hidden}
.jd:has(.jd__t:checked) .sw .on{opacity:1;visibility:visible}
.jd:has(.jd__t:checked) .sw .off{opacity:0;visibility:hidden}
.jd__state .sw{--at:1.05s}
.jd__tr{position:relative;height:150px;container-type:inline-size}
.jd__tr svg{position:absolute;left:0;top:50%;width:100%;height:44px;margin-top:-22px}
.jet .fr__c{fill:#7db4ff}.jet .fr__l{stroke:#7db4ff}.jet .fr__w{fill:#ff6b63}.jet .fr__l2{stroke:#ff6b63}
/* On the band's edge the triangles stand on paper, the semicircles hang into the band. */
.jet .edge .fr__c{fill:var(--cold)}.jet .edge .fr__l{stroke:var(--cold)}
.jd__pk{position:absolute;left:0;opacity:0;padding:7px 11px;font:500 .92rem/1 var(--mono);white-space:nowrap;color:var(--ink)}
.jd__pk--up{top:2px;background:#ff9d97}
.jd__pk--dn{bottom:2px;background:#a9cdff}
.jd__steps{display:grid;grid-template-columns:repeat(5,1fr);gap:18px;margin-top:26px;border-top:2px solid var(--sea)}
.jd__steps li{padding-top:12px;font-size:.98rem;line-height:1.4}
.jd__steps b{display:block;color:#fff;font:600 1.15rem/1.3 var(--display)}
.jd__note{margin-top:18px;font-size:.92rem}
@media (prefers-reduced-motion:no-preference){
  .jd:has(.jd__t:checked) .jd__pk--up{animation:up-a .9s cubic-bezier(.45,0,.3,1) .05s}
  .jd:has(.jd__t:not(:checked)) .jd__pk--up{animation:up-b .9s cubic-bezier(.45,0,.3,1) .05s}
  .jd:has(.jd__t:checked) .jd__pk--dn{animation:dn-a .9s cubic-bezier(.45,0,.3,1) 1.2s}
  .jd:has(.jd__t:not(:checked)) .jd__pk--dn{animation:dn-b .9s cubic-bezier(.45,0,.3,1) 1.2s}
  .jd:has(.jd__t:checked) ~ .jd__steps b{animation:lit-a .7s linear calc(var(--i) * .48s)}
  .jd:has(.jd__t:not(:checked)) ~ .jd__steps b{animation:lit-b .7s linear calc(var(--i) * .48s)}
}
@media (prefers-reduced-motion:reduce){.jd{--at:0s!important}}
@keyframes up-a{0%{transform:none;opacity:0}12%,88%{opacity:1}100%{transform:translateX(calc(100cqw - 100%));opacity:0}}
@keyframes up-b{0%{transform:none;opacity:0}12%,88%{opacity:1}100%{transform:translateX(calc(100cqw - 100%));opacity:0}}
@keyframes dn-a{0%{transform:translateX(calc(100cqw - 100%));opacity:0}12%,88%{opacity:1}100%{transform:none;opacity:0}}
@keyframes dn-b{0%{transform:translateX(calc(100cqw - 100%));opacity:0}12%,88%{opacity:1}100%{transform:none;opacity:0}}
@keyframes lit-a{30%,60%{color:var(--land)}}
@keyframes lit-b{30%,60%{color:var(--land)}}
/* Two air masses close in from both sides; the front stands where they meet. */
${MOTION}
  .jd{view-timeline:--jd block}
  .jd__z{animation:from-west linear both;animation-timeline:--jd;animation-range:entry 0% cover 40%}
  .jd__tr ~ .jd__z{animation-name:from-east}
  .jd__tr svg{animation:stand linear both;animation-timeline:--jd;animation-range:cover 36% cover 56%}
}}
@keyframes from-west{from{transform:translateX(-70vw)}}
@keyframes from-east{from{transform:translateX(70vw)}}
@keyframes stand{from{clip-path:inset(0 50%)}to{clip-path:inset(0)}}
.jpts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px clamp(28px,4vw,64px);margin-top:clamp(48px,6vw,80px)}
.jpts h3{font-size:1.35rem}
.jpts p{margin-top:8px}
.jet code{background:rgb(191 224 238 / .16);color:#fff}
@media (max-width:900px){
  .jd{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 14px;align-items:stretch}
  .jd__tr{grid-column:1/-1;grid-row:2;height:132px}
  .jd__z{min-height:190px;padding:16px}
  .jd__btn{padding:0 16px;font-size:1.15rem}
  .jd__z{padding:clamp(10px,3.6vw,16px)}
  .jd__btn{max-width:100%;gap:7px;padding:0 clamp(6px,2.4vw,16px);font-size:clamp(.8rem,3.8vw,1.15rem)}
  .jd .jd__state{font-size:clamp(.74rem,3.5vw,1rem)}
  .jd__steps{grid-template-columns:minmax(0,1fr);gap:0}
  .jd__steps li{display:grid;grid-template-columns:8.5rem 1fr;align-items:baseline;padding:9px 0;border-bottom:1px solid rgb(191 224 238 / .3)}
  .jpts{grid-template-columns:minmax(0,1fr)}
}

/* ---------- build ---------- */
.bld{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px clamp(24px,3vw,44px)}
.bld h3{margin-bottom:12px;font-size:1.35rem}
.bld .plate + h3{margin-top:28px}
.bld__out{grid-column:1/-1}
.out{display:grid;grid-template-columns:repeat(5,auto);border:2px solid var(--ink);background:var(--ink);color:#fff;font:500 .95rem/1.4 var(--mono)}
.out li{padding:16px 18px;border-left:1px solid rgb(191 224 238 / .3)}
.out li:first-child{border:0;color:var(--sea)}
.out b{display:block;margin-top:4px;font:600 1.25rem/1.2 var(--display);color:#fff}
.out .is-0 b{color:var(--land)}
@media (max-width:900px){.bld{grid-template-columns:minmax(0,1fr)}.out{grid-template-columns:minmax(0,1fr)}.out li{display:flex;justify-content:space-between;gap:14px;border-left:0;border-top:1px solid rgb(191 224 238 / .3);padding:12px 16px}.out b{margin:0;text-align:right}}

${MOTION}
  .bld .plate .h{background:linear-gradient(var(--land),var(--land)) 0 0/100% 100% no-repeat;animation:mark linear both;animation-timeline:view();animation-range:cover 18% cover 40%}
  .out{view-timeline:--out block}
  .out li{animation:print steps(1,end) both;animation-timeline:--out;animation-range:cover calc(10% + var(--i,0) * 5%) cover calc(15% + var(--i,0) * 5%)}
  .out li:nth-child(2){--i:1}.out li:nth-child(3){--i:2}.out li:nth-child(4){--i:3}.out li:nth-child(5){--i:4}
}}
@keyframes mark{from{background-size:0 100%}}
@keyframes print{from{visibility:hidden}}

/* ---------- benchmarks ---------- */
.bn{background:var(--land)}
.bn__grid{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:40px clamp(32px,6vw,96px)}
.bn__r{position:absolute;opacity:0;width:1px;height:1px}
.bn__tabs{display:flex;flex-wrap:wrap;gap:8px}
.bn__tabs label{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:2px solid var(--ink);color:var(--ink);font-weight:600;cursor:pointer;transition:background .15s,color .15s}
.bn__tabs label:hover{background:#f6f2cb}
.bn__chart{display:flex;flex-direction:column;margin-top:28px;gap:16px}
.bn .bar{order:var(--o)}
.bn .bar__track{height:26px;background:none}
.bn .bar__fill{width:var(--w);background:#8b823c;transition:width .6s var(--ease)}
.bn .bar.is-us .bar__fill{background:var(--cold)}
.bn .bar__label{color:var(--ink)}.bn .bar__label small{color:#5b5a35}.bn .bar__val{color:var(--ink);font-size:1.3rem}
.bn :is(.v,.bn__note){display:none}
.bn__note{margin-top:22px;max-width:44em}
.bn__facts{display:grid;align-content:start;border-top:2px solid var(--ink)}
.bn__facts li{padding:16px 0;border-bottom:1px solid rgb(16 38 74 / .35)}
.bn__facts b{display:block;color:var(--ink);font:700 2.1rem/1.1 var(--display);letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.bn__src{margin-top:36px;font-size:.92rem;max-width:80em}
.bn code{background:#f6f2cb}
${[1, 2, 3, 4]
  .map(
    (n) => `.bn:has(#m${n}:checked) .bar{--o:var(--o${n});--w:var(--w${n})}
.bn:has(#m${n}:checked) .v${n}{display:inline}.bn:has(#m${n}:checked) .bn__note--${n}{display:block}
.bn:has(#m${n}:checked) label[for="m${n}"]{background:var(--ink);color:#fff}
.bn:has(#m${n}:focus-visible) label[for="m${n}"]{outline:3px solid var(--cold);outline-offset:3px}`,
  )
  .join("\n")}
@supports not selector(:has(*)){.bn .bar{--o:var(--o1);--w:var(--w1)}.bn .v1{display:inline}.bn .bn__note--1{display:block}.bn__tabs,.fc fieldset{display:none}.lo--site{opacity:1;visibility:inherit}.chart__kb--site{opacity:1}}
/* Forced colours put a plate behind every box of text, so tight lines need room or they cover each other. */
@media (forced-colors:active){.hero h1,.storm :is(.storm__name,.storm__kb){line-height:1.2}.hero__stage::after{display:none}.bn .bar__fill,.wt__list li::after{forced-color-adjust:none}.fc input:checked{forced-color-adjust:none}${[1, 2, 3, 4].map((n) => `.bn:has(#m${n}:checked) label[for="m${n}"]`).join(",")}{outline:4px solid Highlight;outline-offset:2px}}
${MOTION}
  .bn__chart{view-timeline:--bn block}
  .bn .bar__fill{transform-origin:0 0;animation:run linear both;animation-timeline:--bn;animation-range:entry calc(var(--o,1) * 7%) cover calc(30% + var(--o,1) * 5%)}
}}
@media (max-width:900px){.bn__grid{grid-template-columns:minmax(0,1fr)}.bn__tabs label{padding:0 12px;font-size:.96rem}}

/* ---------- outlook ---------- */
.ol{border-top:2px solid var(--ink)}
.ol__row{display:grid;grid-template-columns:96px minmax(0,4fr) minmax(0,7fr);gap:0 clamp(20px,3vw,48px);padding:28px 0;border-bottom:1px solid var(--rule)}
.ol__row svg{width:76px;height:76px}
.ol__row h3{font-size:clamp(1.5rem,2.4vw,2.1rem);line-height:1.1}
:lang(ja) .ol__row h3{font-size:clamp(1.25rem,1.9vw,1.6rem);line-height:1.4}
.ol__row li{padding:5px 0;font-size:1.06rem;color:var(--ink)}
.ol__more{display:flex;flex-wrap:wrap;gap:12px 32px;margin-top:28px}
@media (max-width:760px){.ol__row{grid-template-columns:56px minmax(0,1fr);gap:0 18px;padding:22px 0}.ol__row svg{width:52px;height:52px;grid-row:1/3}.ol__row ul{margin-top:8px}}

${MOTION}
  .ol__row{view-timeline:--sky block}
  .ol__row circle{transform-origin:38px 38px;animation:sky linear both;animation-timeline:--sky;animation-range:entry 20% cover 36%}
  .ol__row circle + circle{animation-name:sky-in;animation-range:cover 18% cover 44%}
}}
@keyframes sky{from{transform:rotate(-200deg);stroke-dasharray:0 208}to{transform:none;stroke-dasharray:208 0}}
@keyframes sky-in{from{transform:scale(0)}}

/* ---------- close: fair weather ---------- */
.end{position:relative;isolation:isolate;overflow:hidden;overflow:clip;background:var(--sea);padding-block:clamp(88px,11vw,170px)}
.end text{font:700 84px var(--display);fill:var(--cold)}
.end text + text{font-size:46px;fill:var(--ink)}
.end h2{font-size:clamp(2.8rem,6.4vw,5.75rem);line-height:.94;max-width:9em}
:lang(ja) .end h2{font-size:clamp(2.2rem,5vw,4.2rem);line-height:1.2}
.end :is(h2,p){paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
.end p{margin-top:20px;font-size:1.12rem;color:var(--ink);max-width:30em}
@media (max-width:900px){.end .sea text{display:none}}
`;
