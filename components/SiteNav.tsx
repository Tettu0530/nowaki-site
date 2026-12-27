import { STRINGS, GH } from "../lib/i18n.ts";
import { MARK_URL } from "../lib/style.ts";
import type { Locale } from "../lib/i18n.ts";

// Site navigation shared by every page. Below 1080px Benchmarks and GitHub fold into a <details>
// menu, below 820px everything does, so it
// needs no JavaScript. The docs are English only and the 404 has no counterpart, so
// they drop the language switch; elsewhere it points at this page in the other language.
export type NavPage = "home" | "jetstream" | "architecture" | "benchmarks" | "docs" | "other";

export default function SiteNav({
  locale = "en",
  page,
  alt = { en: "/", ja: "/ja/" },
}: {
  locale?: Locale;
  page: NavPage;
  alt?: { en: string; ja: string };
}) {
  const s = STRINGS[locale];
  const base = locale === "ja" ? "/ja/" : "/";
  const compare = `${base}benchmarks/`;
  const cur = (p: NavPage) => (page === p ? "page" : undefined);
  const hasLang = page !== "docs" && page !== "other";

  const lang = (cls: string) => (
    <span class={cls} role="group" aria-label={s.nav.lang}>
      <a href={alt.en} lang="en" aria-current={locale === "en" ? "page" : undefined}>
        EN
      </a>
      <a href={alt.ja} lang="ja" aria-current={locale === "ja" ? "page" : undefined}>
        日本語
      </a>
    </span>
  );

  return (
    <header class="nav">
      <div class="wrap nav__in">
        <a href={base} class="brand">
          <img src={MARK_URL} alt="" width="30" height="30" />
          Nowaki
        </a>
        <nav class="nav__links" aria-label="Primary">
          <a class="hide-sm" href={`${base}jetstream/`} aria-current={cur("jetstream")}>
            {s.nav.jetstream}
          </a>
          <a class="hide-sm" href={`${base}architecture/`} aria-current={cur("architecture")}>
            {s.nav.architecture}
          </a>
          <a class="hide-sm" href="/docs/" aria-current={cur("docs")}>
            {s.nav.docs}
          </a>
          <a class="hide-sm hide-md" href={compare} aria-current={cur("benchmarks")}>
            {s.nav.compare}
          </a>
          <a class="hide-sm hide-md" href={GH}>
            GitHub
          </a>
          {hasLang ? lang("lang") : null}
          <a class="btn btn--solid" href="/docs/quickstart/">
            {s.nav.start}
          </a>
          <details class="menu">
            <summary aria-label={s.nav.menu}>
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" stroke-width="2" />
              </svg>
            </summary>
            <div class="menu__panel">
              <a class="menu__sm" href={`${base}jetstream/`} aria-current={cur("jetstream")}>
                {s.nav.jetstream}
              </a>
              <a class="menu__sm" href={`${base}architecture/`} aria-current={cur("architecture")}>
                {s.nav.architecture}
              </a>
              <a class="menu__sm" href="/docs/" aria-current={cur("docs")}>
                {s.nav.docs}
              </a>
              <a href={compare} aria-current={cur("benchmarks")}>
                {s.nav.compare}
              </a>
              <a href={GH}>GitHub</a>
              {hasLang ? lang("menu__lang") : null}
            </div>
          </details>
        </nav>
      </div>
    </header>
  );
}
