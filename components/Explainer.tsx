// Building blocks for the explainer pages (/jetstream, /architecture). No islands:
// these pages ship no JavaScript. Styles: PAGE_CSS in lib/page-style.ts.
import type { ComponentChildren } from "preact";
import SiteNav from "./SiteNav.tsx";
import type { NavPage } from "./SiteNav.tsx";
import SiteFooter from "./SiteFooter.tsx";
import { Front, Sea, Sky } from "./Chart.tsx";
import { Arrow, Command, html } from "./ui.tsx";
import type { Locale } from "../lib/i18n.ts";

export { Arrow, html };

export function Page({
  locale,
  page,
  slug,
  children,
}: {
  locale: Locale;
  page: NavPage;
  slug: string;
  children: ComponentChildren;
}) {
  return (
    <>
      <a class="skip" href="#main">
        {locale === "ja" ? "本文へスキップ" : "Skip to content"}
      </a>
      <SiteNav locale={locale} page={page} alt={{ en: `/${slug}/`, ja: `/ja/${slug}/` }} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} />
    </>
  );
}

/** The page's own stretch of sea: isobars seeded by the slug, and a front along the lower edge when
 *  the page is about one (still = Jetstream, cold = how HTML gets out of the build). */
export function Opener({
  locale,
  seed,
  front,
  h1,
  lead,
  docs,
  other,
}: {
  locale: Locale;
  seed: string;
  front?: "cold" | "warm" | "still";
  h1: string;
  lead: string;
  docs: { href: string; label: string };
  other: { href: string; label: string };
}) {
  return (
    <section class={`xo${front ? " has-front" : ""}`}>
      <Sea seed={seed} w={1440} h={520} mark={locale === "ja" ? "高" : "H"} unit={locale === "ja" ? "このページの JS: 0 KB" : "This page: 0 KB JS"} />
      <div class="wrap">
        <h1 {...html(h1)} />
        <p class="xo__lead">{lead}</p>
        <div class="xo__cta">
          <a class="btn btn--solid" href={docs.href}>
            {docs.label}
          </a>
          <a class="tlink" href={other.href}>
            {other.label}
            <Arrow />
          </a>
        </div>
      </div>
      {front ? <Front kind={front} class="xo__front" /> : null}
    </section>
  );
}

export function Sec({ id, h2, lead, children }: { id: string; h2: string; lead?: string; children: ComponentChildren }) {
  return (
    <section class="sec wrap" aria-labelledby={id}>
      <div class="sec__head">
        <h2 id={id} {...html(h2)} />
        {lead ? <p class="lead" {...html(lead)} /> : null}
      </div>
      {children}
    </section>
  );
}

/** Title-and-text rows on hairlines. */
export function Rows({ rows }: { rows: readonly { t: string; d: string }[] }) {
  return (
    <dl class="xrows">
      {rows.map((r) => (
        <div class="xrows__r">
          <dt>{r.t}</dt>
          <dd {...html(r.d)} />
        </div>
      ))}
    </dl>
  );
}

/** Weather circles, as on the chart: open = clear, ringed = cloud (partly), filled = rain (no). */
export function Wx({ kind }: { kind: "clear" | "cloud" | "rain" }) {
  return (
    <svg class="wx" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.6" fill={kind === "rain" ? "var(--ink)" : "var(--paper)"} stroke="var(--ink)" stroke-width="2" />
      {kind === "cloud" ? <circle cx="8" cy="8" r="2.8" fill="var(--ink)" /> : null}
    </svg>
  );
}

/** A ruled table: first column is the key; the last column is marked clear when ok. */
export function Table({ cols, rows, label }: { cols: readonly string[]; rows: readonly (readonly { v: string; ok?: boolean }[])[]; label: string }) {
  return (
    <div class="xt" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {cols.map((c) => (
              <th scope="col">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr>
              {r.map((c, i) =>
                i === 0 ? (
                  <th scope="row" {...html(c.v)} />
                ) : i === r.length - 1 ? (
                  <td class={c.ok ? "is-ok" : undefined}>
                    <span class="xt__v">
                      <Wx kind={c.ok ? "clear" : "cloud"} />
                      <span {...html(c.v)} />
                    </span>
                  </td>
                ) : (
                  <td {...html(c.v)} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FitLists({ forTitle, items, notTitle, not }: { forTitle: string; items: readonly string[]; notTitle: string; not: readonly string[] }) {
  return (
    <div class="fit">
      {[
        { title: forTitle, list: items, sky: "clear" as const },
        { title: notTitle, list: not, sky: "rain" as const },
      ].map((col) => (
        <div>
          <h3>
            <Sky kind={col.sky} />
            {col.title}
          </h3>
          <ul>
            {col.list.map((x) => (
              <li>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** The closing band: fair weather, the install command (static, no copy island), a link. */
export function Close({ locale, h2, docs }: { locale: Locale; h2: string; docs: { href: string; label: string } }) {
  return (
    <section class="end" aria-labelledby="close-h">
      <Sea seed="fair weather" w={1440} h={420} high={{ x: 1130, y: 210 }} mark={locale === "ja" ? "高" : "H"} />
      <div class="wrap">
        <h2 id="close-h">{h2}</h2>
        <div class="end__cta">
          <Command />
          <a class="tlink" href={docs.href}>
            {docs.label}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
