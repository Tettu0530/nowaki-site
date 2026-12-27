// Docs layout: chapter list, the page (components/Doc.tsx draws its masthead and columns), pager,
// footer. No islands, so every docs page ships zero client JavaScript.
import SiteNav from "../../components/SiteNav.tsx";
import SiteFooter from "../../components/SiteFooter.tsx";
import { Arrow } from "../../components/ui.tsx";
import { GH, NPM, CRATES } from "../../lib/i18n.ts";
import { DOC_GROUPS, DOC_NAV as NAV } from "../../lib/docs-nav.ts";

// Pages serves each chapter at a trailing-slash URL; compare paths without it.
const norm = (p: string) => p.replace(/\/+$/, "") || "/";

function Chapters({ path }: { path: string }) {
  return (
    <>
      {DOC_GROUPS.map((grp) => (
        <div class="chapters">
          <p class="chapters__title">{grp.title}</p>
          <ul>
            {grp.items.map((n) => (
              <li>
                <a href={n.href} class={n.mono ? "mono" : undefined} aria-current={norm(n.href) === path ? "page" : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default function DocsLayout({ children, url }: { children: unknown; url?: URL }) {
  const path = norm(url?.pathname ?? "/docs");
  const at = Math.max(
    0,
    NAV.findIndex((n) => norm(n.href) === path),
  );
  const here = NAV[at];
  const prev = NAV[at - 1];
  const next = NAV[at + 1];

  return (
    <>
      <a class="skip" href="#doc">
        Skip to content
      </a>
      <SiteNav page="docs" />
      <div class="docs">
        <aside class="side">
          <nav aria-label="Chapters">
            <Chapters path={path} />
          </nav>
          <details>
            <summary>
              <span class="side__here">
                <small>Chapter</small>
                {here.label}
              </span>
            </summary>
            <Chapters path={path} />
          </details>
          <div class="side__ext">
            <a class="tlink" href={GH}>
              GitHub
            </a>
            <a class="tlink" href={NPM}>
              npm
            </a>
            <a class="tlink" href={CRATES}>
              crates.io
            </a>
          </div>
        </aside>
        <main class="doc" id="doc">
          {children}
          <nav class="pager" aria-label="Previous and next chapter">
            {prev ? (
              <a href={prev.href} rel="prev">
                <small>Previous</small>
                <span>
                  <Arrow back />
                  {prev.label}
                </span>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a href={next.href} rel="next" class="pager__next">
                <small>Next</small>
                <span>
                  {next.label}
                  <Arrow />
                </span>
              </a>
            ) : null}
          </nav>
        </main>
      </div>
      <SiteFooter locale="en" />
    </>
  );
}
