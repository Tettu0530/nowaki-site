// The five-framework head-to-head on a tiny counter app (this repo's benchmarks/): one group per
// metric, each sorted from best to worst, bars drawn to scale against the group's largest value,
// Nowaki in blue. Shown on /benchmarks; every value comes from benchmarks/results/summary.json.
import { STRINGS, SITE_GH } from "../lib/i18n.ts";
import type { Locale } from "../lib/i18n.ts";
import { BENCH } from "../lib/benchmarks.ts";
import { Arrow, Bar } from "./ui.tsx";

const METRICS = [
  { key: "devFirstMs", unit: "ms", digits: 0 },
  { key: "buildMs", unit: "ms", digits: 0 },
  { key: "jsKB", unit: "KB", digits: 1 },
] as const;

export default function Bench({ locale }: { locale: Locale }) {
  if (!BENCH) return null;
  const b = STRINGS[locale].compare.bench;
  const now = BENCH.frameworks.find((f) => f.framework === "nowaki");
  const note = b.note
    .replace("{runs}", String(now?.runs ?? 3))
    .replace("{machine}", BENCH.machine.split(",").slice(0, 3).join(","))
    .replace("{date}", BENCH.measured)
    .replace("{idle}", String(now?.idleKB ?? 0));
  return (
    <div class="bench" id="bench">
      <div class="bench__head">
        <h3 dangerouslySetInnerHTML={{ __html: b.h3 }} />
        <p class="lead">{b.lead}</p>
      </div>
      <div class="bench__groups">
        {METRICS.map((m, gi) => {
          const rows = [...BENCH.frameworks].sort((x, y) => x[m.key] - y[m.key]);
          const max = Math.max(...rows.map((r) => r[m.key]));
          return (
            <div class="bars">
              <h4>{b.groups[gi]}</h4>
              {rows.map((r) => (
                <Bar
                  label={r.label}
                  version={r.version.split(".").slice(0, 2).join(".")}
                  value={`${r[m.key].toFixed(m.digits)} ${m.unit}`}
                  width={r[m.key] / max}
                  us={r.framework === "nowaki"}
                />
              ))}
            </div>
          );
        })}
      </div>
      <p class="note bench__note" dangerouslySetInnerHTML={{ __html: note }} />
      <a class="tlink bench__src" href={`${SITE_GH}/tree/main/benchmarks`}>
        {b.method}
        <Arrow />
      </a>
    </div>
  );
}
