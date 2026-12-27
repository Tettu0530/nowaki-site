// Renders static/og.png (1200x630) from the built landing page: the chart, the headline and the
// name, nothing else. Run after `pnpm prerender`, with the site served somewhere:
//   node scripts/make-og.mjs http://localhost:4310/ [path to playwright-core]
import { createRequire } from "node:module";
const [url = "http://localhost:4310/", pw = "playwright-core"] = process.argv.slice(2);
const { chromium } = createRequire(import.meta.url)(pw);
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce" });
await page.goto(url);
await page.addStyleTag({
  content: `.nav__links,.menu,.hero__fc,.hero__sub,.hero__cta,.hero__rel,.hero__by,.hero ~ *{display:none!important}
.nav{margin-bottom:-120px!important}.nav__in{min-height:120px!important}.brand{font-size:2.6rem!important}.brand img{width:52px!important;height:52px!important}
.hero{height:630px}.hero__copy{padding-top:150px!important}.hero h1{font-size:84px!important}`,
});
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: "static/og.png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
