// The drawing kit of the weather chart: isobars as contours of a real scalar field, and fronts
// (a curve with triangles, semicircles, or both). Runs on the server at render time and returns
// SVG path data, so the charts cost no client JavaScript.

export type Pt = [number, number];
/** A pressure system: centre, depth (negative = high) and radius. */
export type System = { x: number; y: number; d: number; r: number };

/** A small seeded generator, so each page's field is stable between builds. */
export function seeded(key: string): () => number {
  let h = 2166136261;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Contour lines of the field at each level, joined into smooth paths. */
export function isobars(systems: System[], levels: number[], w: number, h: number, step = 24): { level: number; d: string }[] {
  const f = (x: number, y: number) => 1012 - systems.reduce((a, s) => a + s.d * Math.exp(-((x - s.x) ** 2 * 0.82 + (y - s.y) ** 2 * 1.18) / (2 * s.r * s.r)), 0);
  const nx = Math.ceil(w / step) + 2;
  const ny = Math.ceil(h / step) + 2;
  const v = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => f((i - 1) * step, (j - 1) * step)));
  return levels.map((L) => {
    // Marching squares: each cell links two edge crossings; walk the links into polylines.
    const pts = new Map<string, Pt>();
    const links = new Map<string, string[]>();
    const cross = (i: number, j: number, horizontal: boolean) => {
      const a = v[j][i];
      const b = horizontal ? v[j][i + 1] : v[j + 1][i];
      if (a > L === b > L) return null;
      const t = (L - a) / (b - a);
      const k = `${i},${j},${horizontal ? 1 : 0}`;
      pts.set(k, horizontal ? [(i - 1 + t) * step, (j - 1) * step] : [(i - 1) * step, (j - 1 + t) * step]);
      return k;
    };
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const c = [cross(i, j, true), cross(i + 1, j, false), cross(i, j + 1, true), cross(i, j, false)].filter((k): k is string => k !== null);
        for (let m = 0; m + 1 < c.length; m += 2) {
          links.set(c[m], [...(links.get(c[m]) ?? []), c[m + 1]]);
          links.set(c[m + 1], [...(links.get(c[m + 1]) ?? []), c[m]]);
        }
      }
    const seen = new Set<string>();
    let d = "";
    const starts = [...links.keys()].sort((a, b) => links.get(a)!.length - links.get(b)!.length);
    for (const s of starts) {
      if (seen.has(s)) continue;
      const chain: Pt[] = [];
      let k: string | undefined = s;
      let last = s;
      while (k && !seen.has(k)) {
        seen.add(k);
        chain.push(pts.get(k)!);
        last = k;
        k = links.get(k)!.find((n) => !seen.has(n));
      }
      if (chain.length < 4) continue;
      const closed = links.get(s)!.length > 1 && links.get(last)!.includes(s);
      d += smooth(chain, closed);
    }
    return { level: L, d };
  });
}

/** Quadratic segments through the midpoints: smooth, and short to serialise. */
function smooth(p: Pt[], closed: boolean): string {
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const n = (q: Pt) => `${Math.round(q[0])} ${Math.round(q[1])}`;
  if (closed) {
    let d = `M${n(mid(p[p.length - 1], p[0]))}`;
    for (let i = 0; i < p.length; i++) d += `Q${n(p[i])} ${n(mid(p[i], p[(i + 1) % p.length]))}`;
    return `${d}Z`;
  }
  let d = `M${n(p[0])}`;
  for (let i = 1; i < p.length - 1; i++) d += `Q${n(p[i])} ${n(mid(p[i], p[i + 1]))}`;
  return `${d}L${n(p[p.length - 1])}`;
}

export type FrontKind = "cold" | "warm" | "still";
/**
 * A front along a cubic Bézier chain: the line, then its triangles (cold) or semicircles (warm).
 * "still" is a stationary front: triangles on one side, semicircles on the other, in turn.
 */
export function front(curve: [Pt, Pt, Pt, Pt], kind: FrontKind, gap = 78, size = 17, side = 1): { line: string; cold: string; warm: string } {
  const at = (t: number): Pt => {
    const u = 1 - t;
    const c = [u ** 3, 3 * u * u * t, 3 * u * t * t, t ** 3];
    return [0, 1].map((k) => curve.reduce((s, p, i) => s + c[i] * p[k], 0)) as Pt;
  };
  const N = Math.max(240, Math.ceil(Math.hypot(curve[3][0] - curve[0][0], curve[3][1] - curve[0][1]) / 7.5));
  const pts = Array.from({ length: N + 1 }, (_, i) => at(i / N));
  let cold = "";
  let warm = "";
  let run = gap * 0.4;
  let i = 0;
  for (let k = 1; k <= N; k++) {
    const [a, b] = [pts[k - 1], pts[k]];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    run += seg;
    if (run < gap) continue;
    run = 0;
    const [tx, ty] = [(b[0] - a[0]) / seg, (b[1] - a[1]) / seg];
    const isCold = kind === "cold" || (kind === "still" && i % 2 === 0);
    const s = side * (kind === "still" && !isCold ? -1 : 1);
    const [nx, ny] = [-ty * s, tx * s];
    const p1: Pt = [b[0] - tx * size, b[1] - ty * size];
    const p2: Pt = [b[0] + tx * size, b[1] + ty * size];
    if (isCold) cold += `M${p1.map(r1).join(" ")}L${r1(b[0] + nx * size * 1.35)} ${r1(b[1] + ny * size * 1.35)}L${p2.map(r1).join(" ")}Z`;
    else warm += `M${p1.map(r1).join(" ")}A${size} ${size} 0 0 ${s > 0 ? 0 : 1} ${p2.map(r1).join(" ")}Z`;
    i++;
  }
  return { line: `M${curve[0].join(" ")}C${curve.slice(1).map((p) => p.join(" ")).join(" ")}`, cold, warm };
}

/** One closed isobar around the origin at radius 1000: every ring of the low is this curve, scaled. */
export const RING = (() => {
  const p: Pt[] = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const r = 1000 * (1 + 0.085 * Math.cos(2 * (a + 0.35)) + 0.028 * Math.cos(3 * a + 1.1));
    return [r * Math.cos(a) * 1.06, r * Math.sin(a) * 0.94];
  });
  return smooth(p, true);
})();
