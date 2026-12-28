// The landing's low and its storm, worked out from the measured readings and written as CSS.
//
// A reading is a picture of its rings (lib/chart.ts), drawn once. Choosing a reading and scrolling the
// storm only zoom, turn and fade those pictures, so no frame draws a line again. The first version
// (2026-12-27) moved the 141 rings themselves; Firefox redrew them on three to five cores.
import { reach, rings, ROOM } from "./chart.ts";

export type Stop = { id: string; label: string; kb: number };

// Chart units (1440 x 900): the radius at which ring number "kb" lies, calm and in the storm.
const CALM = 385;
const power = (kb: number) => Math.min(1, Math.max(0, (kb - 8) / 134));
const gale = (kb: number) => CALM * 1.22 * (1 + 0.75 * power(kb));
const spin = (kb: number) => -200 * power(kb);

/** A zoom with a pixel of depth: Firefox draws a flat picture again whenever its scale changes, but one
 *  that has any depth only once. Zoom 1 has none, so a picture at rest is flat and crisp. */
const zoomed = (zoom: number) => `perspective(1000px) translateZ(${zoom === 1 ? 0 : -1}px) scale(${+zoom.toFixed(4)})`;

const pct = (v: number) => `${+(v * 100).toFixed(2)}%`;
const EASE = "animation-timing-function:cubic-bezier(.5,0,.25,1)";

/** Where a rising function reaches a value. */
function solve(f: (x: number) => number, value: number, lo = 0, hi = 1): number {
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < value) lo = mid;
    else hi = mid;
  }
  return lo;
}
// The same easing as two functions: the share of the way covered by a time, and the time for a share.
const curve = (a: number, b: number) => (u: number) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
const [clockOf, wayOf] = [curve(0.5, 0.25), curve(0, 1)];
const covered = (time: number) => wayOf(solve(clockOf, time));
const timeFor = (share: number) => clockOf(solve(wayOf, share));

/** How closely the rings are packed when ring number "kb" lies on the edge of the storm. */
const packed = (kb: number) => reach(kb) / gale(kb);
/** One picture of the storm, and its density at zoom 1. */
type Level = { id: string; kb: number; n: number; density: number };
const level = (id: string, kb: number): Level => ({ id, kb, n: Math.floor(kb), density: packed(kb) });
const size = (l: { kb: number; n: number }, edge: number) => (2 * ROOM * edge * reach(l.n)) / reach(l.kb);

// While the chart is pinned, the scroll plays the five readings from the lightest to the heaviest:
// it travels to each one, then rests on the exact value while the name is on screen. The lengths are
// shares of --run (lib/home-style.ts).
const TRAVEL = [0, 9, 24, 22, 26];
const REST = [13, 12, 15, 15, 24];

export function stormOf(all: Stop[], first: string) {
  const site = all.find((r) => r.id === first)!;
  const stops = all.filter((r) => r !== site).sort((a, b) => a.kb - b.kb);
  const total = stops.reduce((n, _, i) => n + TRAVEL[i] + REST[i], 0);
  let clock = 0;
  const legs = stops.map((s, i) => {
    const rest = clock + TRAVEL[i];
    clock = rest + REST[i];
    // The name blows in over the last part of the trip and leaves over the first part of the next.
    const arrive = i === 0 ? -8 : rest - TRAVEL[i] * 0.42;
    const gone = clock + (TRAVEL[i + 1] ?? 20) * 0.42;
    return { ...level(s.id, s.kb), label: s.label, rest: rest / total, leave: clock / total, arrive: arrive / total, gone: gone / total };
  });

  // A long way between two readings gets a picture in between, so that none is seen far from zoom 1.
  type Shown = Level & { move: [number, string][]; fade: string; from: number; to: number };
  const shown = (l: Level): Shown => ({ id: l.id, kb: l.kb, n: l.n, density: l.density, move: [], fade: "", from: 0, to: 1 });
  const levels = legs.map(shown);
  for (let i = legs.length - 1; i > 0; i--)
    if (legs[i].density / legs[i - 1].density > 2.6) {
      const kb = Math.round(Math.sqrt(legs[i].kb * legs[i - 1].kb));
      levels.splice(i, 0, shown(level(`pass${kb}`, kb)));
    }

  legs.slice(1).forEach((b, i) => {
    const a = legs[i];
    const own = levels.find((l) => l.id === b.id)!;
    const trip = levels.slice(levels.findIndex((l) => l.id === a.id), levels.indexOf(own) + 1);
    // Every picture on this trip is zoomed to the same density at every moment, so their rings coincide.
    for (const l of trip) {
      const at = (r: Level) => `transform:${zoomed(l.density / r.density)} rotate(${spin(r.kb).toFixed(1)}deg)`;
      l.move.push([a.leave, at(a)], [b.rest, at(b)]);
    }
    // The denser picture covers the last one while both are near zoom 1; then the last one goes.
    trip.slice(1).forEach((next, j) => {
      const last = trip[j];
      const when = (share: number) => {
        const spacing = last.density ** (share - 1) * next.density ** -share;
        return a.leave + (b.rest - a.leave) * timeFor((spacing - 1 / a.density) / (1 / b.density - 1 / a.density));
      };
      const [enter, full, out] = [when(0.25), when(0.6), when(0.85)];
      next.fade += `0%,${pct(enter)}{opacity:0}${pct(full)}${next === levels[levels.length - 1] ? ",100%" : ""}{opacity:1}`;
      last.fade += `${last === levels[0] ? "0%," : ""}${pct(full)}{opacity:1}${pct(out)},100%{opacity:0}`;
      next.from = enter;
      last.to = out;
    });
  });
  // In pairs: leave one reading, rest on the next. The first and last places are held to the ends.
  const moves = (l: Shown) => `0%{${l.move[0][1]}}${l.move.map(([t, at], i) => `${pct(t)}{${at}${i % 2 ? "" : `;${EASE}`}}`).join("")}100%{${l.move[l.move.length - 1][1]}}`;

  const steady = (prop: string, v: (kb: number) => string) => legs.map((l) => `${pct(l.rest)}{${prop}:${v(l.kb)}}${pct(l.leave)}{${prop}:${v(l.kb)};${EASE}}`).join("");
  // The number on the way: the ring that is passing the edge of the storm, so it counts what is drawn.
  const count = legs.map((b, i) => {
    const a = legs[i - 1];
    const passing = (time: number) => solve(packed, 1 / (1 / a.density + (1 / b.density - 1 / a.density) * covered(time)), a.kb, b.kb);
    const way = a ? [1, 2, 3, 4, 5, 6, 7].map((n) => `${pct(a.leave + ((b.rest - a.leave) * n) / 8)}{--tenths:${Math.round(passing(n / 8) * 10)}}`) : [];
    return `${way.join("")}${pct(b.rest)},${pct(b.leave)}{--tenths:${Math.round(b.kb * 10)}}`;
  });
  const calm = reach(site.kb) / CALM;
  const last = legs[legs.length - 1];

  // Each picture is written once, for every element that shows it.
  const pictures = new Map<number, string[]>();
  const show = (n: number, sel: string) => pictures.set(n, [...(pictures.get(n) ?? []), sel]);
  for (const r of all) show(Math.floor(r.kb), `.lo--${r.id}`);
  for (const l of levels) show(l.n, `.st--${l.id}`);

  const bulletin = [
    ...[...pictures].map(([n, sel]) => `${sel.join(",")}{background-image:${rings(n)}}`),
    // The bulletin: the chosen reading is drawn flat, the others wait where its rings would meet theirs.
    `.hero{--pick:${reach(site.kb).toFixed(3)};--spin:0deg}`,
    ...all.map((r) => `.lo--${r.id}{--at:${reach(r.kb).toFixed(3)};--d:${size({ kb: r.kb, n: Math.floor(r.kb) }, CALM).toFixed(1)}}.hero:has(#c-${r.id}:checked){--pick:${reach(r.kb).toFixed(3)};--spin:${spin(r.kb).toFixed(1)}deg}`),
    `${all.map((r) => `.hero:has(#c-${r.id}:checked) :is(.lo--${r.id},.chart__kb--${r.id})`).join(",")}{--z:0px;opacity:1;visibility:inherit;transition-delay:0s}`,
  ];
  if (!last) return { legs, levels: [], css: bulletin.join("") }; // no benchmark file, no storm

  const storm = [
    ...levels.map((l) => `.st--${l.id}{--d:${size(l, gale(l.kb)).toFixed(1)};--from:${l.from.toFixed(4)};--to:${l.to.toFixed(4)};animation-name:st-${l.id},on}@keyframes st-${l.id}{${moves(l)}${l.fade}}`),
    `@keyframes calm-out{0%,12%{opacity:1}52%{opacity:0}to{opacity:0;transform:${zoomed(calm / legs[0].density)}}}`,
    `@keyframes gale-in{from{opacity:0;transform:${zoomed(legs[0].density / calm)}}34%{opacity:1}}`,
    `@keyframes cold-turn{${steady("rotate", (kb) => `${(-78 * power(kb)).toFixed(1)}deg`)}}`,
    `@keyframes warm-turn{${steady("rotate", (kb) => `${(-30 * power(kb)).toFixed(1)}deg`)}}`,
    `@keyframes cold-back{to{transform:scale(${(1 / 1.22).toFixed(4)}) rotate(${(78 * power(last.kb)).toFixed(1)}deg)}}`,
    `@keyframes warm-back{to{transform:scale(${(1 / 1.22).toFixed(4)}) rotate(${(30 * power(last.kb)).toFixed(1)}deg)}}`,
    `@keyframes tenths{${count.join("")}}`,
  ];
  return { legs, levels: levels.map((l) => l.id), css: [...bulletin, ...storm].join("") };
}
