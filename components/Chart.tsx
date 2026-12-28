// The landing's surface weather chart. JavaScript is pressure: every ring of the low is 1 KB. The map,
// the ambient weather and the fronts are server-rendered SVG; each low is a picture of its rings
// (lib/chart.ts), and changing the reading exchanges the pictures while they zoom. Two things change
// it, both in CSS (lib/home-style.ts, lib/storm.ts): the radio group in the bulletin, and the scroll
// while the chart is pinned. Everything that moves is a layer of its own, so nothing is redrawn.
import { GRATICULE, LAND } from "../lib/coast.ts";
import { field, front, isobars, seeded } from "../lib/chart.ts";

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

export type Reading = { id: string; text: string };

const sheet = { viewBox: "0 0 1440 900", preserveAspectRatio: "xMaxYMid slice" };

export default function Chart({ label, mark, readings, storm }: { label: string; mark: string; readings: Reading[]; storm: string[] }) {
  const kbX = /^\w/.test(mark) ? 1092 : 1138; // clears "L" or the wider 低
  return (
    <div class="chart" role="img" aria-label={label}>
      <svg class="ly chart__map" {...sheet}>
        <path class="chart__land" d={LAND} />
        <path class="chart__grid" d={GRATICULE} />
      </svg>
      <div class="ly calm">
        <div class="ly calm__in">
          <svg class="ly iso chart__amb" {...sheet}>
            {AMBIENT.map((l) => (
              <path d={l.d} />
            ))}
          </svg>
          <div class="ly low">
            {readings.map((r) => (
              <i class={`lo lo--${r.id}`} />
            ))}
          </div>
          <svg class="ly" {...sheet} style={`--dx:${1040 - kbX}px`}>
            {readings.map((r) => (
              <text x={kbX} y="430" class={`chart__kb chart__kb--${r.id}`}>
                {r.text}
              </text>
            ))}
          </svg>
        </div>
      </div>
      <div class="ly gale">
        <div class="ly gale__in">
          <div class="ly low">
            {storm.map((id) => (
              <i class={`st st--${id}`} />
            ))}
          </div>
        </div>
      </div>
      <svg class="ly chart__cold fr--cold" {...sheet}>
        <path class="fr__l" d={COLD.line} />
        <path class="fr__c" d={COLD.cold} />
      </svg>
      <svg class="ly chart__warm fr--warm" {...sheet}>
        <path class="fr__l" d={WARM.line} />
        <path class="fr__w" d={WARM.warm} />
      </svg>
      <svg class="ly" {...sheet}>
        <text x="1040" y="432" class="chart__l">
          {mark}
        </text>
      </svg>
    </div>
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

/** Open water for bands and mastheads: a seeded field of isobars, stable for each key. The lines are
 *  one picture, so that a band can zoom them without drawing them again. */
export function Sea({ seed, w = 1440, h = 360, high, mark, unit }: { seed: string; w?: number; h?: number; high?: { x: number; y: number }; mark?: string; unit?: string }) {
  const rnd = seeded(seed);
  const at = high ?? { x: w * (0.74 + rnd() * 0.12), y: h * (0.3 + rnd() * 0.4) };
  const systems = [
    { x: at.x, y: at.y, d: -26, r: h * 0.62 },
    { x: w * (0.3 + rnd() * 0.12), y: h * (rnd() > 0.5 ? 1.7 : -0.7), d: 18, r: h * 0.7 },
    { x: w * (1.05 + rnd() * 0.1), y: h * (rnd() > 0.5 ? 1.6 : -0.6), d: 20, r: h * 0.7 },
  ];
  const lines = isobars(systems, [1000, 1004, 1008, 1012, 1016, 1020, 1024, 1028, 1032], w, h, Math.min(28, Math.max(18, h / 16)));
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
    <div class="sea" aria-hidden="true" style={`--ox:${Math.round((100 * c.x) / w)}%;--oy:${Math.round((100 * c.y) / h)}%`}>
      <i style={`background-image:${field(lines, w, h)}`} />
      {mark ? (
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMaxYMid slice">
          <text x={c.x} y={c.y + 8} text-anchor="middle">
            {mark}
          </text>
          {unit ? (
            <text x={c.x} y={c.y + 52} text-anchor="middle">
              {unit}
            </text>
          ) : null}
        </svg>
      ) : null}
    </div>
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
