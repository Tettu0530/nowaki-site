// The landing page, drawn as a surface weather chart (2026-12): JavaScript is pressure, one isobar
// per KB. Every number is computed: this page's weight from the build (lib/bundle.ts), the five
// frameworks from benchmarks/scaling/summary.json. The switches are radio inputs read by CSS
// (:has), and everything tied to the scroll is a CSS scroll-driven animation, so the only script is
// the copy-button island.
import CopyCommand from "../islands/CopyCommand.tsx";
import SiteNav from "./SiteNav.tsx";
import SiteFooter from "./SiteFooter.tsx";
import Support from "./Support.tsx";
import Chart, { Front, Sea, Sky } from "./Chart.tsx";
import { Arrow, html } from "./ui.tsx";
import { STRINGS, GH } from "../lib/i18n.ts";
import type { Locale } from "../lib/i18n.ts";
import { NOWAKI_RELEASE, NOWAKI_VERSION } from "../lib/version.ts";
import { shipped } from "../lib/bundle.ts";
import { SCALING, SOURCE_COMMIT } from "../lib/scaling.ts";
import { JETSTREAM, LIVE_JS_KB } from "../lib/explainers.ts";

const FWS = ["nowaki", "astro", "sveltekit", "nuxt", "next"] as const;
const minor = (v: string) => v.split(".").slice(0, 2).join(".");
const int = (v: number) => Math.round(v).toLocaleString("en-US");

// While the chart is pinned, the scroll plays the five readings from the lightest to the heaviest:
// it travels to each one, then rests on the exact value while the name is on screen. The lengths are
// shares of --run (lib/home-style.ts).
const TRAVEL = [0, 9, 24, 22, 26];
const REST = [13, 12, 15, 15, 24];

function stormOf(stops: { id: string; label: string; kb: number }[]) {
  const total = stops.reduce((n, _, i) => n + TRAVEL[i] + REST[i], 0);
  let at = 0;
  const legs = stops.map((s, i) => {
    const from = at;
    const rest = from + TRAVEL[i];
    at = rest + REST[i];
    // The name blows in over the last part of the trip and leaves over the first part of the next.
    const arrive = i === 0 ? -8 : rest - TRAVEL[i] * 0.42;
    const gone = at + (TRAVEL[i + 1] ?? 20) * 0.42;
    return { ...s, rest: rest / total, leave: at / total, arrive: arrive / total, gone: gone / total };
  });
  const frames = (prop: string, v: (kb: number) => string) =>
    legs.map((l) => `${(l.rest * 100).toFixed(2)}%{${prop}:${v(l.kb)}}${(l.leave * 100).toFixed(2)}%{${prop}:${v(l.kb)};animation-timing-function:cubic-bezier(.5,0,.25,1)}`).join("");
  const css = `@keyframes storm{${frames("--storm", (kb) => kb.toFixed(2))}}@keyframes tenths{${frames("--tenths", (kb) => String(Math.round(kb * 10)))}}`;
  return { legs, css };
}

// Sizes of the example in the build section, gzip -9, built with nowaki 0.20.0 (live.js: LIVE_JS_KB).
const EXAMPLE_KB = { counter: "0.2", islands: "1.5" };

// The four bench tabs. "high" metrics sort descending, the rest ascending.
type Metric = { better: "high" | "low"; get: (fw: string) => number | undefined; fmt: (v: number) => string };
const METRICS: Metric[] = [
  { better: "high", get: (fw) => SCALING?.prod?.[fw]?.postRps, fmt: int },
  { better: "low", get: (fw) => SCALING?.frameworks[fw]?.cells["1000x1"]?.static.median, fmt: (v) => `${int(v)} ms` },
  { better: "low", get: (fw) => SCALING?.frameworks[fw]?.cells["1000x1"]?.devFirst.median, fmt: (v) => `${int(v)} ms` },
  { better: "low", get: (fw) => SCALING?.frameworks[fw]?.cells["10x1"]?.home.jsKB, fmt: (v) => `${v.toFixed(1)} KB` },
];

function benchModel() {
  if (!SCALING?.prod) return null;
  const fws = FWS.filter((fw) => SCALING!.frameworks[fw] && METRICS.every((m) => m.get(fw) !== undefined));
  const ranks = METRICS.map((m) => {
    const sorted = [...fws].sort((a, b) => (m.better === "high" ? m.get(b)! - m.get(a)! : m.get(a)! - m.get(b)!));
    const max = Math.max(...fws.map((fw) => m.get(fw)!));
    return { order: (fw: string) => sorted.indexOf(fw as (typeof fws)[number]) + 1, width: (fw: string) => `${Math.max((m.get(fw)! / max) * 100, 0.6).toFixed(1)}%`, first: sorted[0] };
  });
  const rows = fws.map((fw) => ({
    fw,
    label: SCALING!.frameworks[fw].label,
    version: minor(SCALING!.frameworks[fw].version),
    vars: METRICS.map((_, i) => `--o${i + 1}:${ranks[i].order(fw)};--w${i + 1}:${ranks[i].width(fw)}`).join(";"),
    values: METRICS.map((m) => m.fmt(m.get(fw)!)),
    ranks: ranks.map((r) => r.order(fw)),
  }));
  const wins = ranks.filter((r) => r.first === "nowaki").length;
  const jsLeader = SCALING!.frameworks[ranks[3].first].label;
  const prod = SCALING!.prod!;
  const now = prod.nowaki;
  const others = FWS.filter((fw) => fw !== "nowaki" && prod[fw]);
  const rival = others.map((fw) => prod[fw]).sort((a, b) => a.ttfbP50 - b.ttfbP50)[0];
  const memLeast = others.every((fw) => prod[fw].idleMB > now.idleMB);
  return { rows, wins, total: METRICS.length, jsLeader, now, rival, memLeast };
}

export default function Landing({ locale }: { locale: Locale }) {
  const s = STRINGS[locale];
  const h = s.home;
  const ja = locale === "ja";
  const base = ja ? "/ja/" : "/";
  const gap = ja ? "" : " ";
  const ship = shipped(["CopyCommand"]);
  const siteKB = ship ? ship.total / 1024 : 8.3;
  const kb = siteKB.toFixed(1);
  const roles = h.weight.roles as Record<string, string>;
  const bm = benchModel();
  const fanout = JETSTREAM[locale].fanout.stats[0].v.replace(/\.0(?=\s)/, "");
  const machine = SCALING ? SCALING.machine.split(",").slice(0, 3).join(",") : "";
  const rankText = (n: number) => (ja ? `（${n}位）` : ` (rank ${n})`);
  const readings = [
    { id: "site", label: h.chart.site, kb: siteKB },
    ...FWS.filter((fw) => SCALING?.frameworks[fw]).map((fw) => ({ id: fw as string, label: SCALING!.frameworks[fw].label, kb: SCALING!.frameworks[fw].cells["10x1"].home.jsKB })),
  ];
  const pick = readings
    .map((r) => `.hero:has(#c-${r.id}:checked){--pick:${r.kb.toFixed(2)}}.hero:has(#c-${r.id}:checked) .chart__kb--${r.id}{--on:1}`)
    .join("");
  const storm = stormOf(readings.slice(1).sort((a, b) => a.kb - b.kb));

  return (
    <>
      <a class="skip" href="#main">
        {ja ? "本文へスキップ" : "Skip to content"}
      </a>

      <SiteNav locale={locale} page="home" />
      <main>
      <div class="hero" style={`--site:${kb}`}>
        <style>{pick + storm.css}</style>
        <div class="hero__track">
          <div class="hero__stage">
            <Chart label={h.chart.label.replace("{kb}", kb)} mark={h.chart.mark} readings={readings.map((r) => ({ id: r.id, kb: r.kb, text: `${r.kb.toFixed(1)} KB` }))} />
            {/* Repeats the bulletin's list as a picture, so it is hidden from assistive technology. */}
            <div class="storm" aria-hidden="true">
              <div class="storm__cap">
                <p {...html(h.chart.storm)} />
                <small {...html(h.chart.stormNote)} />
              </div>
              <div class="storm__now">
                <div class="storm__names">
                  {storm.legs.map((l) => (
                    <span class="storm__name" style={`--a:${l.arrive.toFixed(4)};--b:${l.rest.toFixed(4)};--c:${l.leave.toFixed(4)};--d:${l.gone.toFixed(4)}`}>
                      {l.label}
                    </span>
                  ))}
                </div>
                <div class="storm__kb">
                  <b>KB</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="wrap hero__in">
          <div class="hero__copy" id="main">
            <h1 lang="en">
              {h.h1.map((l, i) => (
                <span style={`--i:${i}`}>{l} </span>
              ))}
            </h1>
            <p class="hero__sub">{h.sub}</p>
            <div class="hero__cta">
              <CopyCommand cmd="npm create nowaki@latest" labelCopy={s.copy.copy} labelCopied={s.copy.copied} />
              <a class="tlink" href="/docs/quickstart/">
                {h.quickstart}
                <Arrow />
              </a>
            </div>
            <p class="hero__rel">
              <b>
                {h.release.label} {NOWAKI_RELEASE}
                {ja ? "。" : "."}
              </b>
              {gap}
              {h.release.text}{" "}
              <a class="tlink" href={`${GH}/releases/tag/v${NOWAKI_VERSION}`}>
                {h.release.notes}
              </a>
            </p>
            <Support class="hero__by" />
          </div>
          <div class="hero__fc">
            <section class="bul fc" aria-labelledby="fc-h">
              <h2 id="fc-h">{h.chart.h2}</h2>
              <p class="fc__lead">{h.chart.lead}</p>
              <fieldset>
                <legend class="vh">{h.chart.h2}</legend>
                {readings.map((r, i) => (
                  <label>
                    <input type="radio" name="chart" id={`c-${r.id}`} checked={i === 0} />
                    {r.label}
                    <b>{r.kb.toFixed(1)} KB</b>
                  </label>
                ))}
              </fieldset>
              <p class="fc__note">
                <span {...html(h.chart.note.replace("{date}", `<span class="nb">${SCALING?.measured ?? ""}</span>`))} />
                {gap}
                <a class="tlink" href={`${base}benchmarks/#scale`}>
                  {h.chart.method}
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>

        {/* ── when each part lands: the fronts explained by use ── */}
        <section class="sec wrap lands" aria-labelledby="lands-h">
          <Front kind="cold" class="edge edge--up" />
          <div class="sec__top">
            <h2 id="lands-h" {...html(h.lands.h2)} />
            <div>
              <p>{h.lands.lead}</p>
              <a class="tlink" href="/docs/guides/islands/">
                {h.lands.more}
                <Arrow />
              </a>
            </div>
          </div>
          <div class="mg">
            <div class="mg__row mg__head">
              <span>{h.lands.what}</span>
              <div class="mg__cols">
                {h.lands.cols.map((c) => (
                  <span>{c}</span>
                ))}
              </div>
            </div>
            {h.lands.rows.map((r, i) => (
              <div class="mg__row" style={`--c:${[0, 1, 2, 3, 1][i]}`}>
                <div>
                  {r.t.startsWith("<") ? <code>{r.t}</code> : <b>{r.t}</b>}
                  <small>{r.d}</small>
                </div>
                <div class="mg__plot" aria-hidden="true">
                  <div class="mg__run">
                    <Front kind={i === 0 ? "cold" : i === 4 ? "still" : "warm"} />
                  </div>
                </div>
              </div>
            ))}
            <div class="mg__now" aria-hidden="true">
              <i />
            </div>
          </div>
          <ul class="mg__key">
            {h.lands.key.map((k, i) => (
              <li>
                <Front kind={(["cold", "warm", "still"] as const)[i]} />
                {k}
              </li>
            ))}
          </ul>

          {ship ? (
            <div class="wt">
              <div>
                <h3>{h.weight.h3.replace("{kb}", kb)}</h3>
                <p>{h.weight.lead}</p>
              </div>
              <ul class="wt__list">
                {ship.files.map((f) => (
                  <li class={f.role.endsWith(" island") ? "is-isl" : undefined} style={`--s:${(f.bytes / ship.total).toFixed(3)}`}>
                    <span>{roles[f.role] ?? f.role}</span>
                    <code>{f.file}</code>
                    <b>{(f.bytes / 1024).toFixed(1)} KB</b>
                  </li>
                ))}
                <li class="is-total">
                  <span>{h.weight.total}</span>
                  <b>{kb} KB</b>
                </li>
                {ship.later.length ? (
                  <li class="is-later">
                    <span>{h.weight.later}</span>
                    <b>+{(ship.laterTotal / 1024).toFixed(1)} KB</b>
                  </li>
                ) : null}
              </ul>
            </div>
          ) : null}
        </section>

        {/* ── Jetstream: a stationary front between browser and server ── */}
        <section class="sec jet" aria-labelledby="jet-h">
          <Front kind="still" class="edge" />
          <div class="wrap">
            <div class="sec__top">
              <h2 id="jet-h" {...html(h.jet.h2)} />
              <div>
                <p>{h.jet.lead.replace("{live}", LIVE_JS_KB)}</p>
                <a class="tlink" href={`${base}jetstream/`}>
                  {h.jet.more}
                  <Arrow />
                </a>
              </div>
            </div>
            <div class="jd">
              <input type="checkbox" class="jd__t" id="like" aria-label={h.jet.press} aria-describedby="jd-note" />
              <div class="jd__z">
                <h3>{h.jet.browser}</h3>
                <label for="like" class="jd__btn" aria-hidden="true">
                  <svg width="22" height="20" viewBox="0 0 22 20">
                    <path d="M11 19 2 10a5.4 5.4 0 0 1 0-7.4 5.2 5.2 0 0 1 7.5 0L11 4.200l1.500-1.600a5.200 5.200 0 0 1 7.500 0 5.400 5.400 0 0 1 0 7.400Z" fill="currentColor" />
                  </svg>
                  <span class="sw">
                    <span class="off">{h.jet.like} 41</span>
                    <span class="on">{h.jet.liked} 42</span>
                  </span>
                </label>
                <p>{h.jet.browserD}</p>
              </div>
              <div class="jd__tr" aria-hidden="true">
                <Front kind="still" />
                <span class="jd__pk jd__pk--up">like</span>
                <span class="jd__pk jd__pk--dn">&lt;button&gt;…</span>
              </div>
              <div class="jd__z">
                <h3>{h.jet.server}</h3>
                <code class="jd__state">
                  {"{ likes: "}
                  <span class="sw">
                    <span class="off">41</span>
                    <span class="on">42</span>
                  </span>
                  {" }"}
                </code>
                <p>{h.jet.serverD}</p>
              </div>
            </div>
            <ol class="jd__steps">
              {h.jet.steps.map((c, i) => (
                <li>
                  <b style={`--i:${i}`}>{c.t}</b>
                  <span>{c.d}</span>
                </li>
              ))}
            </ol>
            <p class="jd__note" id="jd-note">
              {h.jet.note}
            </p>
            <div class="jpts">
              {h.jet.points.map((p) => (
                <div>
                  <h3>{p.t}</h3>
                  <p {...html(p.d)} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── build ── */}
        <section class="sec wrap" aria-labelledby="build-h">
          <div class="sec__top">
            <h2 id="build-h" {...html(h.build.h2)} />
            <div>
              <p>{h.build.lead}</p>
              <a class="tlink" href="/docs/">
                {h.build.more}
                <Arrow />
              </a>
            </div>
          </div>
          <div class="bld">
            <div>
              <h3>{h.build.panes[0]}</h3>
              <figure class="plate">
                <figcaption class="plate__file">routes/index.tsx</figcaption>
                <pre>
                  <span class="k">import</span> Counter <span class="k">from</span> <span class="s">"../islands/Counter.tsx"</span>;{"\n"}
                  <span class="k">import</span> Likes <span class="k">from</span> <span class="s">"../islands/Likes.tsx"</span>;{"\n\n"}
                  <span class="k">export const</span> loader = () =&gt; db.posts();{"\n\n"}
                  <span class="k">export default function</span> Home({"{ data }"}) {"{\n"}
                  {"  "}
                  <span class="k">return</span> ({"\n"}
                  {"    <main>\n"}
                  {"      <Posts items={data} />\n"}
                  {"      <Counter "}
                  <span class="h">client:visible</span>
                  {" />\n"}
                  {"      <Likes />\n"}
                  {"    </main>\n"}
                  {"  );\n}"}
                </pre>
              </figure>
            </div>
            <div>
              <h3>{h.build.panes[1]}</h3>
              <figure class="plate">
                <figcaption class="plate__file">islands/Counter.tsx</figcaption>
                <pre>
                  <span class="c">{h.build.counter}</span>
                  {"\n"}
                  <span class="k">export default function</span> Counter() {"{\n"}
                  {"  "}
                  <span class="k">const</span> [n, set] = useState(0);{"\n  …\n}"}
                </pre>
              </figure>
              <h3>{h.build.panes[2]}</h3>
              <figure class="plate">
                <figcaption class="plate__file">islands/Likes.tsx</figcaption>
                <pre>
                  <span class="c">{h.build.likes}</span>
                  {"\n"}
                  <span class="h">export const live</span> = {"{\n"}
                  {"  state: () => ({ likes: 0 }),\n"}
                  {"  on: { like: (s) => ({ likes: s.likes + 1 }) },\n};"}
                </pre>
              </figure>
            </div>
            <div class="bld__out">
              <h3>{h.build.out}</h3>
              <ul class="out">
                <li>$ nowaki build</li>
                <li>
                  Counter.js<b>{EXAMPLE_KB.counter} KB</b>
                </li>
                <li>
                  islands.js<b>{EXAMPLE_KB.islands} KB</b>
                </li>
                <li>
                  live.js<b>{LIVE_JS_KB} KB</b>
                </li>
                <li class="is-0">
                  Likes<b>{h.build.live}</b>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── benchmarks: one chart, four metrics ── */}
        {bm ? (
          <section class="sec bn" id="bench" aria-labelledby="bench-h">
            <div class="wrap">
              <div class="sec__top">
                <h2 id="bench-h" {...html(h.bench.h2)} />
                <div>
                  <p>
                    {h.bench.lead}
                    {gap}
                    {(bm.wins === bm.total ? h.bench.leadsAll : h.bench.leads).replace("{n}", String(bm.wins)).replace("{m}", bm.total === 4 && !ja ? "four" : String(bm.total))}
                    {bm.jsLeader === "Nowaki" ? "" : gap + h.bench.leastJs.replace("{leader}", bm.jsLeader)}
                  </p>
                </div>
              </div>
              <div class="bn__grid">
                <div>
                  <fieldset>
                    <legend class="vh">{ja ? "比べる項目" : "What to compare"}</legend>
                    {[1, 2, 3, 4].map((n) => (
                      <input type="radio" name="metric" id={`m${n}`} class="bn__r" checked={n === 1} aria-label={h.bench.tabs[n - 1]} />
                    ))}
                  </fieldset>
                  <div class="bn__tabs" aria-hidden="true">
                    {h.bench.tabs.map((t, i) => (
                      <label for={`m${i + 1}`}>{t}</label>
                    ))}
                  </div>
                  <div class="bn__chart">
                    {bm.rows.map((r) => (
                      <div class={`bar${r.fw === "nowaki" ? " is-us" : ""}`} style={r.vars}>
                        <span class="bar__label">
                          {r.label} <small>{r.version}</small>
                        </span>
                        <span class="bar__val">
                          {r.values.map((v, i) => (
                            <span class={`v v${i + 1}`}>
                              {v}
                              <span class="vh">{rankText(r.ranks[i])}</span>
                            </span>
                          ))}
                        </span>
                        <div class="bar__track">
                          <div class="bar__fill" />
                        </div>
                      </div>
                    ))}
                  </div>
                  {h.bench.notes.map((t, i) => (
                    <p class={`bn__note bn__note--${i + 1}`}>{t}</p>
                  ))}
                </div>
                <ul class="bn__facts">
                  <li>
                    <b>{fanout}</b>
                    {h.bench.fanout}{" "}
                    <a class="tlink" href={`${base}jetstream/#fanout-h`}>
                      {h.bench.fanoutMore}
                    </a>
                  </li>
                  <li>
                    <b>{bm.now.ttfbP50.toFixed(2)} ms</b>
                    {h.bench.ttfb.replace("{other}", bm.rival.label).replace("{them}", bm.rival.ttfbP50.toFixed(2))}
                  </li>
                  <li>
                    <b>{Math.round(bm.now.idleMB)} MB</b>
                    {bm.memLeast ? h.bench.memLeast : h.bench.mem}
                  </li>
                </ul>
              </div>
              <p class="bn__src">
                {h.bench.src.replace("{machine}", machine).replace("{date}", SCALING!.measured).replace("{commit}", SOURCE_COMMIT)}
                <br />
                <a class="tlink" href={`${base}benchmarks/`}>
                  {h.bench.more}
                  <Arrow />
                </a>
              </p>
            </div>
          </section>
        ) : null}

        {/* ── outlook ── */}
        <section class="sec wrap" aria-labelledby="ol-h">
          <div class="sec__top">
            <h2 id="ol-h">{h.outlook.h2}</h2>
            <p>{h.outlook.lead}</p>
          </div>
          <div class="ol">
            {h.outlook.rows.map((r) => (
              <div class="ol__row">
                <Sky kind={r.sky} />
                <h3>{r.t}</h3>
                <ul>
                  {r.items.map((x) => (
                    <li>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div class="ol__more">
            <a class="tlink" href={`${GH}/blob/main/ROADMAP.md`}>
              {h.outlook.roadmap}
              <Arrow />
            </a>
            <a class="tlink" href="/docs/migrate-from-astro/">
              {h.outlook.astro}
              <Arrow />
            </a>
            <a class="tlink" href="/docs/migrate-from-nextjs/">
              {h.outlook.next}
              <Arrow />
            </a>
          </div>
        </section>

        {/* ── close: a high, 0 KB ── */}
        <section class="end" aria-labelledby="end-h">
          <Sea seed="fair weather" w={1440} h={560} high={{ x: 1090, y: 270 }} mark={h.close.mark} unit="0 KB" />
          <div class="wrap">
            <h2 id="end-h" {...html(h.close.h2)} />
            <p>{h.close.lead}</p>
            <div class="hero__cta">
              <CopyCommand cmd="npm create nowaki@latest" labelCopy={s.copy.copy} labelCopied={s.copy.copied} />
              <a class="tlink" href="/docs/quickstart/">
                {h.quickstart}
                <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </>
  );
}
