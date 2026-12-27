// Not found. `nowaki prerender` writes this as 404.html, which Cloudflare Pages serves
// (with a 404 status) for unknown paths. A static page cannot know the requested path
// or locale, so it speaks both languages. No islands: it ships no JavaScript.
import SiteNav from "../components/SiteNav.tsx";
import { Sea } from "../components/Chart.tsx";
import { Arrow } from "../components/ui.tsx";
import { BASE_CSS, FAVICON, FONT_PRELOADS, THEME_COLOR } from "../lib/style.ts";
import { PAGE_CSS } from "../lib/page-style.ts";

export const lang = "en";
export const title = "Not found · Nowaki";
export const head = `
<meta name="robots" content="noindex" />
${THEME_COLOR}
${FAVICON}
${FONT_PRELOADS}
<style>${BASE_CSS}${PAGE_CSS}</style>`;

export default function NotFound() {
  return (
    <>
      <SiteNav page="other" />
      <main id="main" class="lost">
        <Sea seed="404" w={1440} h={820} high={{ x: 1210, y: 290 }} mark="H" unit="404" />
        <div class="wrap">
          <h1>No page at this address, just open sea.</h1>
          <p>The link may be old, or the page has moved.</p>
          <p lang="ja">このアドレスにページはありません。リンクが古いか、ページが移動した可能性があります。</p>
          <div class="xo__cta">
            <a class="btn btn--solid" href="/">
              Home
            </a>
            <a class="btn" href="/ja/" lang="ja">
              日本語のトップ
            </a>
            <a class="tlink" href="/docs/">
              Docs
              <Arrow />
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
