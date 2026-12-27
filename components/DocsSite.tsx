// The docs-site benchmark on /benchmarks: the same content-collection docs site built by Nowaki and
// Astro at 20, 100 and 500 entries, with and without caches. Read at render time from
// benchmarks/docs-site/summary.json (a verbatim copy, see its README). Cold numbers, where Nowaki
// is slower, are shown next to the warm ones on the same scale.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { STRINGS, GH } from "../lib/i18n.ts";
import type { Locale } from "../lib/i18n.ts";
import { Arrow, Bar } from "./ui.tsx";

type Stat = { median: number; p25: number; p75: number };
type Size = { cold: Stat; warm: Stat; pages: Record<string, { jsKB: number }> };
type Fw = { label: string; version: string; sizes: Record<string, Size> };
type DocsSite = { measured: string; machine: string; frameworks: Record<string, Fw> };

function load(): DocsSite | null {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), "benchmarks/docs-site/summary.json"), "utf8"));
  } catch {
    return null;
  }
}
const DATA = load();

const ms = (v: number) => `${Math.round(v).toLocaleString("en-US")} ms`;

export default function DocsSite({ locale }: { locale: Locale }) {
  const now = DATA?.frameworks.nowaki;
  const astro = DATA?.frameworks.astro;
  if (!DATA || !now || !astro) return null;
  const t = STRINGS[locale].docsSite;
  const sizes = Object.keys(now.sizes).filter((n) => astro.sizes[n]).sort((a, b) => +a - +b);
  const max = Math.max(...sizes.flatMap((n) => [now.sizes[n].cold.median, now.sizes[n].warm.median, astro.sizes[n].cold.median, astro.sizes[n].warm.median]));
  const ratios = sizes.map((n) => astro.sizes[n].warm.median / now.sizes[n].warm.median);
  const jsOf = (fw: Fw) => Math.max(...sizes.flatMap((n) => Object.values(fw.sizes[n].pages ?? {}).map((p) => p.jsKB)));
  const machine = DATA.machine.split(",").slice(0, 3).join(",");
  return (
    <div class="bench" id="docs-site">
      <div class="bench__head">
        <h3 dangerouslySetInnerHTML={{ __html: t.h2 }} />
        <p class="lead">{t.lead}</p>
      </div>
      <div class="bench__groups">
        {sizes.map((n) => {
          const rows = [
            { label: `Nowaki · ${t.warm}`, v: now.sizes[n].warm.median, us: true },
            { label: `Nowaki · ${t.cold}`, v: now.sizes[n].cold.median, us: true },
            { label: `Astro · ${t.warm}`, v: astro.sizes[n].warm.median, us: false },
            { label: `Astro · ${t.cold}`, v: astro.sizes[n].cold.median, us: false },
          ];
          return (
            <div class="bars">
              <h4>{t.group.replace("{n}", n)}</h4>
              {rows.map((r) => (
                <Bar label={r.label} value={ms(r.v)} width={r.v / max} us={r.us} />
              ))}
            </div>
          );
        })}
      </div>
      <p class="note bench__note">
        {t.slower.replace("{min}", Math.min(...ratios).toFixed(1)).replace("{max}", Math.max(...ratios).toFixed(1))}{" "}
        {t.js.replace("{nowaki}", String(jsOf(now))).replace("{astro}", String(jsOf(astro)))}
      </p>
      <p class="note bench__note">{t.note.replace("{machine}", machine).replace("{date}", DATA.measured).replace("{nowaki}", now.version).replace("{astro}", astro.version)}</p>
      <p class="bench__links">
        <a class="tlink bench__src" href={`${GH}/blob/main/BENCHMARKS.md#docs-site--nowaki-vs-astro`}>
          {t.method}
          <Arrow />
        </a>
        <a class="tlink bench__src" href="/docs/migrate-from-astro/">
          {t.guide}
          <Arrow />
        </a>
      </p>
    </div>
  );
}
