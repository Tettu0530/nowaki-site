// The frame every docs page shares: a masthead of sea (isobars seeded by the page's path, so each
// chapter has its own weather, around a high marked 0 KB: docs pages ship no JavaScript), the
// reading column, and "On this page" when there are enough sections to need it.
import type { ComponentChildren } from "preact";
import { Sea } from "./Chart.tsx";
import { DOC_GROUPS } from "../lib/docs-nav.ts";

export type TocItem = { id: string; text: string };

/** The h2 list of a rendered Markdown page, from the ids and labels comrak writes. */
export function tocOf(htmlSrc: string): TocItem[] {
  const unesc = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  return [...htmlSrc.matchAll(/<h2 id="([^"]+)">[^]*?data-heading-content="([^"]*)"/g)].map((m) => ({ id: m[1], text: unesc(m[2]) }));
}

function Toc({ items }: { items: TocItem[] }) {
  return (
    <ul>
      {items.map((t) => (
        <li>
          <a href={`#${t.id}`}>{t.text}</a>
        </li>
      ))}
    </ul>
  );
}

export default function Doc({ path, title, lead, toc = [], children }: { path: string; title: ComponentChildren; lead?: ComponentChildren; toc?: TocItem[]; children: ComponentChildren }) {
  const norm = (p: string) => p.replace(/\/+$/, "");
  const group = DOC_GROUPS.find((g) => g.items.some((n) => norm(n.href) === norm(path)))?.title;
  const many = toc.length > 2;
  return (
    <>
      <header class="mast">
        <Sea seed={norm(path)} w={1180} h={250} high={{ x: 1010, y: 116 }} mark="H" unit="This page: 0 KB JS" />
        <nav class="crumb" aria-label="Breadcrumb">
          <a href="/docs/">Docs</a>
          {group ? <span>{group}</span> : null}
        </nav>
        <h1>{title}</h1>
        {lead ? <div class="mast__lead">{lead}</div> : null}
      </header>
      <div class={`cols${many ? " has-toc" : ""}`}>
        {many ? (
          <>
            <details class="toc toc--fold">
              <summary>On this page</summary>
              <Toc items={toc} />
            </details>
            <nav class="toc toc--side" aria-labelledby="toc-h">
              <h2 id="toc-h">On this page</h2>
              <Toc items={toc} />
            </nav>
          </>
        ) : null}
        <article class="md">{children}</article>
      </div>
    </>
  );
}
