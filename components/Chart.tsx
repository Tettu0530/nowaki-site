// The landing's surface weather chart, server-rendered SVG. JavaScript is pressure: every ring of
// the low is 1 KB. The rings are one curve, scaled by its number (--k) over the reading being drawn
// (--kb), so changing the reading repacks the same rings. Two things change it, both in CSS
// (lib/home-style.ts): the radio group in the bulletin, and the scroll while the chart is pinned.
import { GRATICULE, LAND } from "../lib/coast.ts";
import { front, isobars, RING, seeded } from "../lib/chart.ts";

const COLD = front([[1002, 496], [930, 640], [720, 690], [470, 930]], "cold", 84, 17, -1);
const WARM = front([[1022, 486], [1130, 500], [1260, 590], [1480, 596]], "warm", 84, 16, -1);

const FIELD = [
  { x: 1010, y: 470, d: 30, r: 330 },
  { x: 60, y: 1080, d: -20, r: 330 },
  { x: 260, y: -60, d: -9, r: 260 },
  { x: 1660, y: 60, d: -14, r: 260 },
];
// Only the lines outside the low; inside it the rings take over.
const AMBIENT = isobars(FIELD, [1003, 1007, 1011, 1015, 1019, 1023, 1027], 1440, 900, 30);

export type Reading = { id: string; kb: number; text: string };

export default function Chart({ label, mark, readings }: { label: string; mark: string; readings: Reading[] }) {
  const max = Math.floor(Math.max(...readings.map((r) => r.kb)));
  const kbX = /^\w/.test(mark) ? 1092 : 1138; // clears "L" or the wider 低
  return (
    <svg class="chart" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice" role="img" aria-label={label}>
      <defs>
        <path id="ring" d={RING} />
        {/* Changes nothing on screen. Firefox gives each moving ring a surface of its own; a filter on
            the chart makes it draw all of them as one (300 ms a frame without it, 17 ms with it). */}
        <filter id="flat" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">
          <feConvolveMatrix order="1" kernelMatrix="1" />
        </filter>
      </defs>
      <g class="chart__cam">
        <path class="chart__land" d={LAND} />
        <path class="chart__grid" d={GRATICULE} />
        <g class="iso chart__amb">
          {AMBIENT.map((l) => (
            <path d={l.d} class={l.level % 20 === 3 || l.level === 1011 ? "is-major" : undefined} />
          ))}
        </g>
        <g transform="translate(1010 470)">
          <g class="iso chart__low">
            {Array.from({ length: max }, (_, i) => (
              <use href="#ring" class={(i + 1) % 5 === 0 ? "is-major" : undefined} style={`--k:${i + 1}`} />
            ))}
          </g>
        </g>
        <g class="chart__cold fr--cold">
          <path class="fr__l" d={COLD.line} />
          <path class="fr__c" d={COLD.cold} />
        </g>
        <g class="chart__warm fr--warm">
          <path class="fr__l" d={WARM.line} />
          <path class="fr__w" d={WARM.warm} />
        </g>
      </g>
      <g class="chart__mark" style={`--dx:${1040 - kbX}px`}>
        <text x="1040" y="432" class="chart__l">
          {mark}
        </text>
        {readings.map((r) => (
          <text x={kbX} y="430" class={`chart__kb chart__kb--${r.id}`}>
            {r.text}
          </text>
        ))}
      </g>
    </svg>
  );
}

/** A straight front drawn at a fixed height and cropped to its box: cold = HTML from the server,
 *  warm = JavaScript waking up in the browser, still = the two in standing exchange. */
export function Front({ kind, class: cls = "" }: { kind: "cold" | "warm" | "still"; class?: string }) {
  // Longer than the box on both sides (whole pairs of pips), so that it can drift with the scroll.
  const f = front([[-336, 22], [560, 22], [1456, 22], [2352, 22]], kind, 84, 13, kind === "warm" ? -1 : kind === "still" ? -1 : 1);
  return (
    <svg class={`fr fr--${kind} ${cls}`} viewBox="0 0 1800 44" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      <g>
        <path class="fr__l" d={f.line} />
        {kind === "still" ? <path class="fr__l2" d={f.line} style="--off0:-34" /> : null}
        {f.cold ? <path class="fr__c" d={f.cold} /> : null}
        {f.warm ? <path class="fr__w" d={f.warm} /> : null}
      </g>
    </svg>
  );
}

/** Open water for bands and mastheads: a seeded field of isobars, stable for each key. */
export function Sea({ seed, w = 1440, h = 360, high, mark, unit }: { seed: string; w?: number; h?: number; high?: { x: number; y: number }; mark?: string; unit?: string }) {
  const rnd = seeded(seed);
  const at = high ?? { x: w * (0.74 + rnd() * 0.12), y: h * (0.3 + rnd() * 0.4) };
  const field = [
    { x: at.x, y: at.y, d: -26, r: h * 0.62 },
    { x: w * (0.3 + rnd() * 0.12), y: h * (rnd() > 0.5 ? 1.7 : -0.7), d: 18, r: h * 0.7 },
    { x: w * (1.05 + rnd() * 0.1), y: h * (rnd() > 0.5 ? 1.6 : -0.6), d: 20, r: h * 0.7 },
  ];
  const lines = isobars(field, [1000, 1004, 1008, 1012, 1016, 1020, 1024, 1028, 1032], w, h, Math.min(28, Math.max(18, h / 16)));
  // The mark sits in the middle of the innermost ring, which the neighbouring systems push around.
  const inner = lines.filter((l) => l.d).sort((a, b) => b.level - a.level)[0];
  const rings = (inner?.d.split("M").filter(Boolean) ?? []).map((sub) => {
    const n = (sub.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
    const mid = (k: number) => {
      const v = n.filter((_, i) => i % 2 === k);
      return (Math.min(...v) + Math.max(...v)) / 2;
    };
    return { x: mid(0), y: mid(1) };
  });
  const c = rings.sort((a, b) => Math.hypot(a.x - at.x, a.y - at.y) - Math.hypot(b.x - at.x, b.y - at.y))[0] ?? at;
  return (
    <svg class="sea" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMaxYMid slice" aria-hidden="true" style={`--ox:${Math.round(c.x)}px;--oy:${Math.round(c.y)}px`}>
      <g class="iso">
        {lines.map((l) => (l.d ? <path d={l.d} class={l.level % 20 === 0 ? "is-major" : undefined} /> : null))}
      </g>
      {mark ? (
        <>
          <text x={c.x} y={c.y + 8} text-anchor="middle">
            {mark}
          </text>
          {unit ? (
            <text x={c.x} y={c.y + 52} text-anchor="middle">
              {unit}
            </text>
          ) : null}
        </>
      ) : null}
    </svg>
  );
}

/** Weather symbols (the circles of a Japanese chart): clear, clouding over or clearing, rain. */
export function Sky({ kind }: { kind: "clear" | "cloud" | "rain" }) {
  return (
    <svg viewBox="0 0 76 76" aria-hidden="true">
      <circle cx="38" cy="38" r="33" fill={kind === "rain" ? "var(--ink)" : "var(--paper)"} stroke="var(--ink)" stroke-width="5" />
      {kind === "cloud" ? <circle cx="38" cy="38" r="18" fill="none" stroke="var(--ink)" stroke-width="5" /> : null}
    </svg>
  );
}
