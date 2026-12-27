// Footer shared by every page except the docs.
import { STRINGS, GH, CRATES, NPM } from "../lib/i18n.ts";
import type { Locale } from "../lib/i18n.ts";
import { MARK_URL } from "../lib/style.ts";
import Support from "./Support.tsx";

const CHANGELOG = `${GH}/blob/main/CHANGELOG.md`;

export default function SiteFooter({ locale }: { locale: Locale }) {
  const s = STRINGS[locale];
  const base = locale === "ja" ? "/ja/" : "/";
  return (
    <footer class="foot">
      <div class="wrap">
        <div class="foot__top">
          <div>
            <a href={base} class="brand">
              <img src={MARK_URL} alt="" width="30" height="30" />
              Nowaki
            </a>
            <p>{s.footer.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <a href={`${base}jetstream/`}>{s.nav.jetstream}</a>
            <a href={`${base}architecture/`}>{s.nav.architecture}</a>
            <a href={`${base}benchmarks/`}>{s.nav.compare}</a>
            <a href="/docs/">{s.nav.docs}</a>
            <a href={GH}>GitHub</a>
            <a href={NPM}>npm</a>
            <a href={CRATES}>crates.io</a>
            <a href={CHANGELOG}>Changelog</a>
          </nav>
        </div>
        <div class="foot__legal">
          <span>{s.footer.copyright}</span>
          <span>{s.footer.windName}</span>
          <Support class="foot__by" />
        </div>
        <p class="foot__tm">{s.footer.trademark}</p>
      </div>
    </footer>
  );
}
