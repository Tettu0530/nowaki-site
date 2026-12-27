// Styles of the explainer pages (/jetstream, /architecture), /benchmarks and the 404. No scripts.
import { MOTION, MOTION_CSS } from "./motion-style.ts";

export const PAGE_CSS = `${MOTION_CSS}
.sea text{font:700 84px var(--display);fill:var(--cold);paint-order:stroke;stroke:var(--sea);stroke-width:12}
.sea text + text{font-size:30px;fill:var(--ink)}
/* The nav floats on the opening sea. */
.nav{background:none;margin-bottom:-76px}
:is(.xo,.lost) .wrap{padding-top:76px}
@media (max-width:520px){.nav{margin-bottom:-68px}:is(.xo,.lost) .wrap{padding-top:68px}}
/* ---------- opener ---------- */
.xo{position:relative;isolation:isolate;overflow:hidden;overflow:clip;background:var(--sea);padding:clamp(44px,6vw,88px) 0 clamp(48px,6vw,84px)}
.xo .sea{position:absolute;inset:0;z-index:-1;width:100%;height:100%}
.xo__front{position:absolute;z-index:-1;left:0;bottom:0;width:100%;height:44px}
.xo h1{max-width:12em;font-size:clamp(2.7rem,6vw,5.2rem);line-height:.96;letter-spacing:-.025em}
:lang(ja) .xo h1{font-size:clamp(2rem,4.2vw,3.5rem);line-height:1.25}
.xo :is(h1,p){paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
.xo__lead{margin-top:26px;max-width:38em;font-size:1.16rem;color:var(--ink)}
:lang(ja) .xo__lead{font-size:1.02rem}
.xo__cta{margin-top:28px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}
.has-front{padding-bottom:clamp(92px,9vw,130px)}
/* On load the calm spreads out from the high; scrolling away opens it further. */
@media (prefers-reduced-motion:no-preference){
  :is(.xo,.lost) .sea .iso{animation:spread 2s cubic-bezier(.3,.1,.3,1) backwards}
  .xo__front{animation:pass 1.5s var(--ease) .25s backwards}
}
${MOTION}
  .xo{view-timeline:--xo block;view-timeline-inset:0px}
  .xo .sea .iso{animation:spread 2s cubic-bezier(.3,.1,.3,1) backwards,open-out linear both;animation-timeline:auto,--xo;animation-range:normal,exit 0% exit 100%}
  .xo .sea text{animation:sink linear both;animation-timeline:--xo;animation-range:exit 0% exit 100%}
}}
@keyframes spread{from{clip-path:circle(0 at var(--ox) var(--oy)) view-box}to{clip-path:circle(1500px at var(--ox) var(--oy)) view-box}}
@keyframes pass{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes open-out{to{transform:scale(2.3)}}
@keyframes sink{to{transform:translateY(120px)}}
/* ---------- sections ---------- */
.sec{padding-block:clamp(56px,6vw,92px)}
.sec + .sec{padding-top:0}
.sec__head{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:16px clamp(32px,6vw,96px);align-items:start;margin-bottom:clamp(28px,3vw,44px)}
.sec h2{font-size:clamp(2rem,3.4vw,3rem);line-height:1.02}
:lang(ja) .sec h2{font-size:clamp(1.6rem,2.6vw,2.2rem);line-height:1.35}
.lead{font-size:1.08rem;max-width:38em}
:lang(ja) .lead{font-size:1rem}
.note{margin-top:22px;max-width:52em;font-size:.98rem;color:var(--muted)}
@media (max-width:900px){.sec__head{grid-template-columns:minmax(0,1fr)}}
/* code beside its notes */
.xcode{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:28px clamp(32px,6vw,96px);align-items:start}
.xpoints > div{padding:14px 0;border-bottom:1px solid var(--rule)}
.xpoints > div:first-child{padding-top:0}
.xpoints dt{color:var(--ink);font:700 1.3rem/1.3 var(--display)}
.xpoints dt code{font:600 1.08rem/1.4 var(--mono);background:none;padding:0}
.xpoints dd{margin-top:4px}
@media (max-width:900px){.xcode{grid-template-columns:minmax(0,1fr)}}
/* term and text rows */
.xrows{border-top:2px solid var(--ink)}
.xrows__r{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:4px clamp(24px,4vw,64px);padding:18px 0;border-bottom:1px solid var(--rule)}
.xrows dt{color:var(--ink);font:700 1.3rem/1.35 var(--display)}
.xrows dd{max-width:46em}
@media (max-width:760px){.xrows__r{grid-template-columns:minmax(0,1fr)}}
.xmore{display:inline-block;margin-top:22px}
.xsrc{display:inline-block;margin-top:14px}
/* readings */
.xstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.xstats > div{padding:20px 28px 24px}
.xstats > div:first-child{padding-left:0}
.xstats > div + div{border-left:1px solid var(--rule)}
.xstats b{display:block;font:700 clamp(2rem,3.4vw,3rem)/1.1 var(--display);letter-spacing:-.015em;color:var(--ink)}
.xstats p{margin-top:8px}
@media (max-width:760px){.xstats{grid-template-columns:minmax(0,1fr)}.xstats > div{padding:16px 0}.xstats > div + div{border-left:0;border-top:1px solid var(--rule)}}
/* one round trip: events go right (warm), patches come back left (cold) */
.seq__lanes,.seq__track{display:grid;grid-template-columns:repeat(3,1fr)}
.seq__lanes{position:relative;margin-right:calc(5 / 12 * 100%);background:var(--ink);color:#fff;font:700 1.15rem/1.2 var(--display);text-align:center}
.seq__lanes span{padding:12px 6px}
.seq__s{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);border-bottom:1px solid var(--rule)}
.seq__track{position:relative;min-height:96px;background:linear-gradient(var(--ink),var(--ink)) calc(100% / 6) 0/2px 100% no-repeat,linear-gradient(var(--ink),var(--ink)) 50% 0/2px 100% no-repeat,linear-gradient(var(--ink),var(--ink)) calc(500% / 6) 0/2px 100% no-repeat}
.seq__arrow{position:absolute;top:50%;left:calc((var(--from) * 2 + 1) / 6 * 100%);width:calc((var(--to) - var(--from)) / 3 * 100%);height:5px;margin-top:-2px;background:var(--warm)}
.is-left .seq__arrow{background:var(--cold)}
.seq__pk{position:absolute;top:50%;right:30%;width:26px;height:13px;margin-top:-15px;border-radius:26px 26px 0 0;background:var(--warm)}
.is-left .seq__pk{right:auto;left:30%;width:0;height:0;margin-top:2px;border-radius:0;background:none;border:14px solid transparent;border-bottom:0;border-top:19px solid var(--cold)}
.is-self .seq__arrow{left:calc((var(--at) * 2 + 1) / 6 * 100%);width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:var(--paper);border:5px solid var(--ink)}
.is-self .seq__pk{display:none}
.seq__txt{padding:18px 0 18px clamp(24px,3vw,44px)}
.seq__txt b{color:var(--ink);font:700 1.3rem/1.3 var(--display)}
.seq__txt p{margin-top:2px}
@media (max-width:900px){
  .seq__lanes{margin-right:0;font-size:1rem}
  .seq__s{grid-template-columns:minmax(0,1fr)}
  .seq__track{min-height:64px}
  .seq__txt{padding:6px 0 18px}
}
/* Each message crosses to the other lane as its row comes up the screen. */
${MOTION}
  .seq__s{view-timeline:--hop block}
  .seq__s :is(.seq__arrow,.seq__pk){animation:hop-right linear both;animation-timeline:--hop;animation-range:cover 16% cover 46%}
  .seq__arrow{container-type:inline-size}
  .is-left .seq__arrow{animation-name:hop-left}
  .is-right .seq__pk{animation-name:ride-right}
  .is-left .seq__pk{animation-name:ride-left}
  .is-self .seq__arrow{animation-name:turn;animation-range:cover 16% cover 36%}
}}
@keyframes hop-right{from{clip-path:inset(-30px 100% -30px 0)}to{clip-path:inset(-30px 0 -30px 0)}}
@keyframes hop-left{from{clip-path:inset(-30px 0 -30px 100%)}to{clip-path:inset(-30px 0 -30px 0)}}
@keyframes ride-right{from{transform:translateX(-70cqw)}}
@keyframes ride-left{from{transform:translateX(70cqw)}}
@keyframes turn{from{transform:scale(0)}}
/* the system: two runtimes */
.sys{display:grid;grid-template-columns:minmax(0,1fr) 110px minmax(0,1fr) 110px minmax(0,1fr);align-items:stretch}
.sys__box{padding:22px 24px;border:2px solid var(--ink)}
.sys__box.is-rust{background:var(--land)}
.sys__box h3{font-size:1.5rem}
.sys__box h3 code{margin-left:.5em;font:500 .95rem var(--mono);color:var(--body)}
.sys__box li{padding:9px 0;border-top:1px solid var(--rule);font-size:1rem;line-height:1.45}
.sys__box ul{margin-top:14px}
.sys__link{position:relative;display:grid;place-content:center;text-align:center;font-weight:600;font-size:.92rem;line-height:1.25;color:var(--ink)}
.sys__link::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:5px solid var(--cold)}
.sys__link span{position:relative;padding:4px;background:var(--paper);margin-inline:10px}
@media (max-width:1000px){.sys{grid-template-columns:minmax(0,1fr)}.sys__link{min-height:74px}.sys__link::before{left:50%;right:auto;top:0;bottom:0;border:0;border-left:5px solid var(--cold)}}
${MOTION}
  .sys{view-timeline:--sys block}
  .sys__link::before{transform-origin:0 0;animation:run linear both;animation-timeline:--sys;animation-range:cover 26% cover 40%}
  .sys__link ~ .sys__link::before{animation-range:cover 38% cover 52%}
  @media (max-width:1000px){.sys__link{view-timeline:--link block}.sys__link::before,.sys__link ~ .sys__link::before{animation-name:fall;animation-timeline:--link;animation-range:cover 10% cover 45%}}
}}
@keyframes fall{from{transform:scaleY(0)}}
/* the build, in order */
.pipe{border-top:2px solid var(--ink);counter-reset:none}
.pipe li{display:grid;grid-template-columns:3.2rem minmax(0,10rem) minmax(0,1fr);align-items:baseline;padding:14px 0;border-bottom:1px solid var(--rule)}
.pipe__n{font:700 1.3rem/1.3 var(--display);color:var(--cold);font-variant-numeric:tabular-nums}
.pipe h3{font-size:1.3rem}
@media (max-width:600px){.pipe li{grid-template-columns:2.2rem minmax(0,1fr)}.pipe p{grid-column:2}}
${MOTION}
  .pipe li{view-timeline:--step block}
  .pipe h3{justify-self:start;background:linear-gradient(var(--land),var(--land)) 0 0/0 100% no-repeat;animation:wake linear both;animation-timeline:--step;animation-range:cover 22% cover 58%}
}}
/* fits and gaps */
.fit{display:grid;grid-template-columns:1fr 1fr;gap:32px clamp(32px,5vw,80px)}
.fit > div{border-top:2px solid var(--ink);padding-top:18px}
.fit h3{display:flex;align-items:center;gap:14px;font-size:1.6rem}
.fit h3 svg{width:38px;height:38px;flex:none}
.fit ul{margin-top:12px}
.fit li{padding:9px 0;border-top:1px solid var(--rule)}
@media (max-width:760px){.fit{grid-template-columns:minmax(0,1fr)}}
/* close */
.end{position:relative;isolation:isolate;overflow:hidden;overflow:clip;background:var(--sea);padding-block:clamp(72px,8vw,120px)}
.end > svg{position:absolute;inset:0;z-index:-1;width:100%;height:100%}
.end h2{font-size:clamp(2.3rem,4.6vw,4rem);line-height:1;paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
:lang(ja) .end h2{font-size:clamp(1.8rem,3.4vw,2.8rem);line-height:1.3}
.end__cta{margin-top:28px;display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center}
@media (max-width:1000px){.sea text{display:none}}
/* ---------- benchmarks ---------- */
.bench{padding-top:clamp(56px,6vw,92px)}
.bench__head{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:16px clamp(32px,6vw,96px);align-items:start;margin-bottom:clamp(28px,3vw,44px)}
@media (max-width:900px){.bench__head{grid-template-columns:minmax(0,1fr)}}
.bench__head h3{font-size:clamp(1.8rem,3vw,2.6rem);line-height:1.05;letter-spacing:-.015em}
:lang(ja) .bench__head h3{font-size:clamp(1.45rem,2.3vw,1.95rem);line-height:1.35}
.bench__groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px clamp(28px,3.5vw,56px)}
.bars{display:grid;gap:14px;align-content:start}
.bars :is(h3,h4){padding-bottom:12px;border-bottom:2px solid var(--ink);font-size:1.16rem;line-height:1.3}
.bar__val small{font:400 .88rem var(--text);color:var(--muted);margin-left:.4em}
@media (max-width:960px){.bench__groups{grid-template-columns:minmax(0,1fr)}}
.bench__src{display:inline-block;margin-top:14px}
.bench__links{display:flex;flex-wrap:wrap;gap:0 28px}
.only{display:inline-block;margin-left:10px;padding:2px 8px;background:var(--cold);color:#fff;font:600 .82rem/1.4 var(--text);white-space:nowrap}
.scale__charts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px clamp(28px,4vw,64px)}
@media (max-width:900px){.scale__charts{grid-template-columns:minmax(0,1fr)}}
.sc figcaption{padding-bottom:12px;border-bottom:2px solid var(--ink);color:var(--ink);font:700 1.16rem/1.3 var(--display)}
.sc svg{display:block;width:100%;height:auto;margin-top:14px;overflow:visible}
.sc__grid{stroke:var(--rule)}
.sc :is(.sc__tick,.sc__axis,.sc__label){font:400 13px var(--text);fill:var(--muted);font-variant-numeric:tabular-nums}
.sc__s polyline{fill:none;stroke:#7896ad;stroke-width:2;stroke-linejoin:round}
.sc__s circle{fill:#7896ad;stroke:var(--paper);stroke-width:2}
.sc__s.is-us polyline{stroke:var(--cold);stroke-width:3.5}
.sc__s.is-us circle{fill:var(--cold)}
.sc .is-us .sc__label{fill:var(--ink);font-weight:600}
@media (max-width:760px){.sc :is(.sc__tick,.sc__axis,.sc__label){font-size:17px}}
/* Bars run out to their measured length, lines are drawn from the smallest site to the largest. */
${MOTION}
  .bars{view-timeline:--bars block}
  .bar__fill{transform-origin:0 0;animation:run linear both;animation-timeline:--bars;animation-range:entry 10% cover 44%}
  .sc{view-timeline:--sc block}
  .sc__s polyline{stroke-dasharray:1 1;animation:plot linear both;animation-timeline:--sc;animation-range:cover 18% cover 54%}
  .sc__s circle{transform-box:fill-box;transform-origin:center;animation:dot linear both;animation-timeline:--sc;animation-range:cover calc(15% + var(--i) * 12%) cover calc(20% + var(--i) * 12%)}
}}
@keyframes plot{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes dot{from{transform:scale(0)}}
.scale__js{margin-top:44px;max-width:780px}
.scale__table{margin-top:32px}
.scale__table summary{width:max-content;max-width:100%;cursor:pointer;color:var(--ink);font-weight:600}
.scale__table .xt{margin-top:16px}
.scale__table td{font-variant-numeric:tabular-nums}
.prod__notes{margin-top:32px;border-top:1px solid var(--rule);max-width:56em}
.prod__notes li{padding:11px 0;border-bottom:1px solid var(--rule)}
@media (max-width:760px){:is(p,li,dd,dt,td,th) code{white-space:normal;overflow-wrap:anywhere}}
@media (max-width:760px){.only{margin-left:0}}
/* ---------- 404 ---------- */
.lost{position:relative;isolation:isolate;overflow:hidden;min-height:100svh;background:var(--sea);display:grid;align-content:center;padding-block:56px}
.lost .sea{position:absolute;inset:0;z-index:-1;width:100%;height:100%}
.lost h1{font-size:clamp(3rem,7vw,6rem);line-height:.94;max-width:9em}
.lost :is(h1,p){paint-order:stroke fill;-webkit-text-stroke:9px var(--sea)}
.lost p{margin-top:20px;max-width:34em;font-size:1.12rem;color:var(--ink)}
.lost p + p{margin-top:8px}
`;
