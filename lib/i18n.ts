import { BASE_CSS, FONT_PRELOADS, FAVICON, THEME_COLOR } from "./style.ts";
import { HOME_CSS } from "./home-style.ts";
import { PAGE_CSS } from "./page-style.ts";

export const locales = ["en", "ja"] as const;
export type Locale = (typeof locales)[number];

export const GH = "https://github.com/Tettu0530/nowaki";
export const SITE_GH = "https://github.com/Tettu0530/nowaki-site";
export const CRATES = "https://crates.io/crates/nowaki";
export const NPM = "https://www.npmjs.com/package/nowaki";

export const STRINGS = {
  en: {
    title: "Nowaki: a full-stack web framework on a Rust toolchain, installed with npm",
    desc: "Nowaki (野分) is a full-stack web framework on a Rust toolchain (oxc). Pages render to HTML; only the islands you mark ship JavaScript, and Jetstream islands ship none. Installed with npm, no Rust required.",
    ogTitle: "Nowaki: full-stack like Next.js, islands like Astro, installed with npm",
    nav: { docs: "Docs", jetstream: "Jetstream", architecture: "Architecture", github: "GitHub", compare: "Benchmarks", start: "Get started", lang: "Language", menu: "Menu" },
    compare: {
      h2: "Next to Next.js and Astro.",
      lead: "Where it differs, and where it doesn't.",
      cols: ["Nowaki", "Next.js", "Astro"],
      onlyTag: "Only Nowaki",
      rows: [
        { feature: "Live islands, zero client JS", nowaki: "Jetstream", next: "RSC ships React", astro: "Server Islands render once", highlight: true },
        { feature: "Toolchain", nowaki: "Rust (oxc)", next: "Turbopack (SWC)", astro: "Vite, Rolldown" },
        { feature: "JavaScript by default", nowaki: "Zero, islands only", next: "React and hydration", astro: "Zero, islands only" },
        { feature: "Full-stack app", nowaki: "Loaders, actions, API", next: "Mature", astro: "Growing" },
        { feature: "Maturity", nowaki: "Pre-1.0, API frozen", next: "Mature", astro: "Mature" },
      ],
      note: "Server functions, streaming SSR and deploy adapters exist in all three.",
      bench: {
        h3: "Five frameworks, one app, measured.",
        lead: "The same page with one counter, built and started on one machine. Lower is better.",
        groups: ["Dev server, first page, cold", "Production build, HTML included", "JavaScript on first load, gzip"],
        note: "Median of {runs} runs on {machine}, {date}. Caches cleared before every run. Dev is timed from start until <code>/</code> returns the page, and the build includes writing the HTML (for Nowaki, <code>nowaki prerender</code>). First-load JavaScript is everything the browser runs for <code>/</code>: files and inline scripts, measured in headless Chromium. Nowaki's figure includes its {idle} KB client router, which loads once the page is idle. The app is tiny, so these numbers mostly show each framework's fixed cost.",
        method: "Apps, scripts and raw runs",
      },
      scale: {
        h3: "At scale: one blog, 1 to 1000 pages.",
        lead: "The same blog at four sizes: a dynamic route, a nested layout, Markdown, a search island, a sortable table, a form, an API route, and a theme toggle on every page. The slope is what each extra page costs.",
        charts: ["Static build, every page to HTML", "Dev server, first page, cold"],
        axis: "pages",
        jsTitle: "JavaScript on the home page, 1 to 10 Counter islands plus the theme toggle, gzip",
        perIsland: "per island",
        leader: "{leader} ships the least JavaScript at every size, and each island adds {a} KB there against {b} KB on Nowaki.",
        usLeader: "Not counting its router, which loads only when a link is hovered, focused or touched, Nowaki ships the least JavaScript at every size. Each island adds {b} KB on Nowaki against {a} KB on {rival}.",
        table: "Show the numbers (ms)",
        tableCols: ["Framework", "Build, {p} pages", "Dev, {p} pages"],
        note: "Median of 10 runs after a discarded warm-up, one framework at a time, on {machine}, {date}. Jetstream, images, HMR and Web Vitals are not compared yet.",
        method: "The app, the rules and every run",
      },
      prod: {
        h3: "In production: one Node process, 100 pages.",
        lead: "Requests per second on a post page, rendered on every request and then with each framework's ISR, and the memory each server holds at idle. More requests and less memory are better.",
        groups: ["Post page, rendered per request", "Post page, with the framework's ISR", "Memory at idle"],
        ordinals: ["first", "second", "third", "fourth", "fifth"],
        rank: "Rendered per request, Nowaki comes {rank}.",
        isr: "ISR hits are served by the Rust front alone. Above about 100,000 req/s the figure is likely bounded by the load generator on the same machine, not by the server. {noisr} have no built-in ISR.",
        csp: "With <code>NOWAKI_CSP=enforce</code>, Nowaki served {csp} req/s against {plain} without it: no measurable cost.",
        note: "Each framework's own server, one Node process, <code>NODE_ENV=production</code>, 100 pages. <code>oha</code> with 50 connections for 10 seconds after a 3-second warm-up; median of {runs} runs on {machine}, {date}. Memory is the whole process tree at idle.",
        mem: "Nowaki's memory is for the server binary started directly. Since 0.16 the npm <code>nowaki</code> command replaces itself with that binary on Linux and macOS; on Windows and older Node versions it keeps a Node wrapper process running (about 46 MB in 0.15).",
        ttfb: "Time to first byte on a post page, p50 over one keep-alive connection: Nowaki {us} ms, {other} {them} ms.",
        method: "How the servers were measured",
      },
    },
    footer: {
      tagline: "A full-stack web framework on a Rust toolchain. Zero JS by default, installed with npm.",
      copyright: "MIT © 2026 Tettu0530",
      windName: "野分 · an autumn typhoon wind",
      trademark: "Next.js is a trademark of Vercel, Inc. Astro is a trademark of The Astro Technology Company. Nuxt, SvelteKit and other names are trademarks of their respective owners. Nowaki is an independent project, not affiliated with or endorsed by any of them.",
    },
    copy: { copy: "copy", copied: "copied" },
    home: {
      h1: ["Calm pages.", "JavaScript only", "where you mark it."],
      sub: "Nowaki is a full-stack web framework on a Rust toolchain: routes, loaders and actions like Next.js, islands like Astro. Pages arrive as HTML, and only the islands you mark bring code.",
      quickstart: "Quickstart",
      release: { label: "Latest release", text: "The API is frozen and the 1.0 release candidate is on npm next. No Rust to install.", notes: "Release notes" },
      chart: {
        label: "A surface weather chart where pressure is JavaScript: each closed isobar around the low is one kilobyte. At first it shows this page, a shallow low of {kb} KB; the options in the pressure chart box redraw it.",
        mark: "L",
        h2: "Pressure chart",
        lead: "One isobar for every KB of JavaScript a page runs on first load, gzip.",
        site: "This page",
        note: "The five are the home page of one blog, {date}. Nowaki's router loads when a link is hovered, focused or touched, and isn't counted.",
        method: "Method",
        storm: "One blog, built with five frameworks. Each isobar is 1\u00a0KB of the JavaScript its home page runs on first load.",
        stormNote: "Gzip. Nowaki's router loads when a link is hovered, focused or touched, and isn't counted.",
      },
      lands: {
        h2: "HTML lands first. Code waits for its cue.",
        lead: "Islands are in the first response as HTML, like the rest of the page. The directive you write decides when each one wakes up.",
        more: "Islands and hydration",
        what: "Part of the page",
        cols: ["Response", "Load", "Idle", "In view"],
        rows: [
          { t: "The page", d: "Readable at once, with 0 KB of JavaScript" },
          { t: "<Search client:load />", d: "Hydrates as soon as the page loads" },
          { t: "<Chat client:idle />", d: "Hydrates when the browser is idle" },
          { t: "<Comments client:visible />", d: "Hydrates when it scrolls into view" },
          { t: "<Likes />", d: "A live island: the server keeps answering, and its component code never leaves" },
        ],
        key: ["HTML from the server", "JavaScript wakes in the browser", "Both, in standing exchange"],
      },
      weight: {
        h3: "This page weighs {kb} KB",
        lead: "Read from the build you are looking at. The copy button is the only island here; the charts, the switches and everything that moves are HTML and CSS. A page with no island, like every page of the docs, ships no JavaScript.",
        total: "First load, gzip -9",
        later: "Page router, when a link is hovered, focused or touched",
        roles: {},
      },
      jet: {
        h2: "Live islands that keep their code at home",
        lead: "With Jetstream, an island's state and handlers stay on the server. A click goes up, the island renders again, and a {live} KB runtime puts the new HTML in place.",
        more: "How Jetstream works",
        browser: "Browser",
        browserD: "0 bytes of component code",
        server: "Server",
        serverD: "Runs the handler, renders the island",
        like: "Like",
        liked: "Liked",
        press: "Like (a simulated live island)",
        steps: [
          { t: "Click", d: "data-live=\"like\"" },
          { t: "Event", d: "goes up the socket" },
          { t: "Render", d: "new state, signed" },
          { t: "Patch", d: "comes back as HTML" },
          { t: "Morph", d: "applied in place" },
        ],
        note: "Simulated in CSS, slowed down so you can follow it.",
        points: [
          { t: "Forms and inputs", d: "Submit, input and change events. Rows with a key keep their elements." },
          { t: "Rooms and live queries", d: "Every tab in a room shares one state, and <code>publish()</code> pushes a change from the server." },
          { t: "Every server target", d: "A WebSocket on <code>nowaki start</code>, one POST per event on the deploy adapters." },
        ],
      },
      build: {
        h2: "Write a route, mark an island, ship",
        lead: "oxc parses, bundles and hashes in Rust. Preact renders on Node, so npm packages keep working. Every build reports the JavaScript each route sends.",
        more: "All features in the docs",
        panes: ["Write a route", "Mark an island", "Or keep it on the server"],
        counter: "// hydrates in the browser",
        likes: "// runs on the server",
        out: "What this example ships, gzip (0.20.0)",
        live: "0 KB, live",
      },
      bench: {
        h2: "Five frameworks, one blog",
        lead: "Search, a sortable table, a validated form, an API route and a theme toggle on every page, built and served on one machine, one framework at a time.",
        leads: "Nowaki is best on {n} of these {m}. JavaScript is counted without its router, which loads when a link is hovered, focused or touched.",
        leadsAll: "Nowaki is best on all {m}, with its JavaScript counted without the router, which loads when a link is hovered, focused or touched.",
        leastJs: "{leader} ships the least JavaScript.",
        tabs: ["Requests per second", "Static build", "Dev server", "JavaScript"],
        notes: [
          "A post page rendered on every request, each framework's own server in one Node process. Higher is better.",
          "Every page of a 1000-page blog written to HTML. Lower is better.",
          "From a cold start until the first page of the 1000-page blog returns. Lower is better.",
          "Everything the browser runs when the home page loads, gzip: one Counter island and the theme toggle. Nowaki's router loads only when a link is hovered, focused or touched, and is not counted. Lower is better.",
        ],
        fanout: "p95 for one change to reach 1000 live connections. A separate run on Nowaki 0.16.1.",
        fanoutMore: "How it was measured",
        ttfb: "time to first byte, p50. {other}: {them}\u00a0ms",
        memLeast: "at idle, the least of the five servers",
        mem: "at idle",
        src: "Medians on {machine}, {date}: 5 runs for the servers, 10 after a warm-up for builds and dev. Source: Tettu0530/nowaki benchmarks/compare at {commit}.",
        more: "All benchmarks, including the ones Nowaki loses",
      },
      outlook: {
        h2: "The outlook, without spin",
        lead: "A personal open-source project, MIT licensed. The API is frozen since 0.20. Until 1.0, use it for side projects and experiments, not production-critical work.",
        rows: [
          { sky: "clear", t: "Clear: a good fit", items: ["Pages that are mostly content and server data", "Forms and auth without a client runtime on every page"] },
          { sky: "cloud", t: "Clearing: what 1.0 waits for", items: ["Release candidates on npm next, 14 days or more with no API change", "The rest of the docs and migration guides", "The 1.0 benchmark run"] },
          { sky: "rain", t: "Rain: not yet", items: ["Apps where nearly everything is stateful", "Production-critical work, until 1.0"] },
        ],
        roadmap: "Read the roadmap",
        astro: "Migrating from Astro",
        next: "Migrating from Next.js",
      },
      close: { h2: "Start under a clear sky", lead: "One command, no Rust to install. A new page ships 0 KB until you mark an island.", mark: "H" },
    },
    benchPage: {
      title: "Benchmarks: five frameworks, measured · Nowaki",
      desc: "Every number on nowaki.dev, with the method: a small app's dev and build times, one blog at 1 to 1000 pages, and each framework's production server, measured against Astro, SvelteKit, Next.js and Nuxt.",
      h1: "Five frameworks, measured.",
      lead: "Every number on nowaki.dev comes from these runs: a small app for dev and build times, one blog at 1 to 1000 pages, and each framework's own production server. One framework at a time on one machine; results that favor others are shown as measured.",
      back: "Back to the overview",
      method: "Harness and raw runs",
    },
    docsSite: {
      h2: "A docs site, Nowaki against Astro",
      lead: "The same docs site in both: a typed content collection of Markdown and MDX entries, three highlighted code fences and one local photo per entry, a generated sitemap, and static output. Nowaki uses only its built-ins.",
      group: "{n} entries",
      cold: "no cache",
      warm: "with cache",
      slower: "Without a cache Nowaki is slower: AVIF takes much longer to encode than WebP, and Nowaki uses no C codecs, so it cannot use sharp or libwebp. With its cache it is faster at every size ({min}–{max}x).",
      js: "First-load JavaScript is {nowaki} KB for Nowaki and {astro} KB for Astro on a Markdown entry, an MDX entry and the docs index.",
      note: "Median of 5 runs after a warm-up on {machine}, {date}. No cache deletes the output and every framework cache first; with cache keeps the caches. Nowaki {nowaki}, Astro {astro}.",
      method: "The docs-site benchmark and its raw runs",
      guide: "Migrating from Astro",
    },
  },

  ja: {
    title: "Nowaki | Rust 製ツールチェーンのフルスタック Web フレームワーク",
    desc: "Nowaki（野分）は、Rust 製のツールチェーン（oxc）で動くフルスタック Web フレームワークです。ページはサーバーで HTML にレンダリングし、JavaScript を送るのは指定したアイランドだけです。Jetstream アイランドは、コンポーネントの JavaScript を一切送りません。npm でインストールでき、Rust は必要ありません。",
    ogTitle: "Nowaki | Rust 製ツールチェーンのフルスタック Web フレームワーク",
    nav: { docs: "ドキュメント", jetstream: "Jetstream", architecture: "アーキテクチャ", github: "GitHub", compare: "ベンチマーク", start: "はじめる", lang: "言語", menu: "メニュー" },
    compare: {
      h2: "Next.js、Astro との比較",
      lead: "異なる点と、共通する点をまとめました。",
      cols: ["Nowaki", "Next.js", "Astro"],
      onlyTag: "Nowaki のみ",
      rows: [
        { feature: "クライアント JS ゼロで動くアイランド", nowaki: "Jetstream", next: "RSC でも React を送る", astro: "Server Islands は1回だけレンダリング", highlight: true },
        { feature: "ツールチェーン", nowaki: "Rust（oxc）", next: "Turbopack（SWC）", astro: "Vite、Rolldown" },
        { feature: "デフォルトの JavaScript", nowaki: "ゼロ（アイランドのみ）", next: "React とハイドレーション", astro: "ゼロ（アイランドのみ）" },
        { feature: "フルスタック開発", nowaki: "loader、action、API", next: "成熟", astro: "発展中" },
        { feature: "成熟度", nowaki: "1.0 前（API は凍結済み）", next: "成熟", astro: "成熟" },
      ],
      note: "サーバー関数、ストリーミング SSR、デプロイアダプターは3つとも備えています。",
      bench: {
        h3: "5つのフレームワークを<wbr>同じアプリで計測",
        lead: "カウンターが1つだけある同じページを、同じマシンでビルドして起動しました。いずれも、値が小さいほど優れています。",
        groups: ["dev サーバーの初回表示（コールドスタート）", "本番ビルド（HTML の出力まで）", "初回に読み込む JavaScript（gzip 圧縮後）"],
        note: "{machine} で {runs} 回計測した中央値です（{date}）。計測のたびにキャッシュを削除しています。dev は起動から <code>/</code> がページを返すまで、ビルドは HTML の出力まで（Nowaki は <code>nowaki prerender</code>）の時間です。初回の JavaScript は、ヘッドレス Chromium で <code>/</code> を開いたときにブラウザが実行するすべて（外部ファイルとインラインスクリプト）を数えています。Nowaki の値には、ページがアイドル状態になってから読み込むクライアントルーター（{idle} KB）も含みます。アプリがごく小さいため、主に各フレームワークの固定コストを表す数値です。",
        method: "アプリ、スクリプト、計測データ（英語）",
      },
      scale: {
        h3: "1〜⁠1000ページの<wbr>ブログで計測",
        lead: "動的ルート、ネストしたレイアウト、Markdown、検索、並べ替えできる表、フォーム、API ルート、全ページ共通のテーマ切り替えを備えた同じブログを、4つの規模で生成して計測しました。線の傾きが、1ページあたりのコストを表します。",
        charts: ["静的ビルド（全ページを HTML に出力）", "dev サーバーの初回表示（コールドスタート）"],
        axis: "ページ数",
        jsTitle: "トップページの JavaScript（Counter のアイランド 1 → 10 個とテーマ切り替え、gzip 圧縮後）",
        perIsland: "アイランド1個あたり",
        leader: "JavaScript の量は、どの規模でも {leader} が最も少なくなりました。アイランドを1個増やすごとに、{leader} は {a} KB、Nowaki は {b} KB 増えます。",
        usLeader: "リンクに触れたときに読み込むルーターを除くと、JavaScript の量はどの規模でも Nowaki が最も少なくなりました。アイランドを1個増やすごとに、Nowaki は {b} KB、{rival} は {a} KB 増えます。",
        table: "数値を表で見る（ms）",
        tableCols: ["フレームワーク", "ビルド（{p}ページ）", "dev（{p}ページ）"],
        note: "{machine} でフレームワークを1つずつ計測し、ウォームアップの1回を除いた10回の中央値を示しています（{date}）。Jetstream、画像、HMR、Web Vitals はまだ比較していません。",
        method: "アプリ、ルール、すべての計測結果（英語）",
      },
      prod: {
        h3: "本番サーバーでの計測",
        lead: "100ページのブログを使い、記事ページが1秒間に処理できるリクエスト数を計測しました。条件は、リクエストごとにレンダリングする場合と、各フレームワークの ISR を使う場合の2通りです。あわせて、待機時のメモリ使用量も計測しています。リクエスト数は多いほど、メモリは少ないほど優れています。",
        groups: ["記事ページ（毎回レンダリング）", "記事ページ（ISR を使用）", "待機時のメモリ使用量"],
        ordinals: ["1位", "2位", "3位", "4位", "5位"],
        rank: "リクエストごとにレンダリングする場合、Nowaki は{rank}です。",
        isr: "ISR のキャッシュにヒットしたリクエストには、Node を通さず Rust のフロントだけで応答します。10万 req/s を超える値は、サーバーではなく、同じマシンで動かした計測ツールの限界で頭打ちになっている可能性があります。{noisr} には標準の ISR がありません。",
        csp: "<code>NOWAKI_CSP=enforce</code> を設定しても Nowaki は {csp} req/s で、CSP なしの {plain} req/s と比べて計測できるほどの差はありませんでした。",
        note: "各フレームワーク標準のサーバーを、Node のプロセス1つ、<code>NODE_ENV=production</code>、100ページの条件で動かしました。3秒のウォームアップのあと、<code>oha</code> で50接続、10秒間の負荷をかけています。値は {machine} で {runs} 回計測した中央値です（{date}）。メモリは待機時のプロセスツリー全体の使用量です。",
        mem: "Nowaki のメモリ使用量は、サーバーのバイナリを直接起動したときの値です。0.16 以降、Linux と macOS では npm の <code>nowaki</code> コマンドが自身のプロセスをこのバイナリに置き換えます。Windows や古い Node では Node のラッパープロセスが残り、0.15 の計測ではその分だけメモリが約 46 MB 増えていました。",
        ttfb: "記事ページの TTFB（keep-alive の接続1本、p50）は、Nowaki が {us} ms、{other} が {them} ms でした。",
        method: "サーバーの計測方法（英語）",
      },
    },
    footer: {
      tagline: "Rust 製ツールチェーンのフルスタック Web フレームワーク。デフォルトで JS ゼロ、npm でインストールできます。",
      copyright: "MIT © 2026 Tettu0530",
      windName: "野分（のわき）：野の草を吹き分ける、秋の強い風",
      trademark: "Next.js は Vercel, Inc.、Astro は The Astro Technology Company の商標です。Nuxt、SvelteKit などの名称は、それぞれの権利者の商標です。Nowaki は独立したプロジェクトであり、いずれの企業とも提携・公認関係はありません。",
    },
    copy: { copy: "コピー", copied: "コピーしました" },
    home: {
      h1: ["Calm pages.", "JavaScript only", "where you mark it."],
      sub: "Nowaki は、Rust 製のツールチェーンで動くフルスタック Web フレームワークです。ルート、loader、action をサーバーで実行し、ページを HTML で返します。ブラウザに JavaScript を送るのは、指定したアイランドだけです。",
      quickstart: "クイックスタート（英語）",
      release: { label: "最新リリース", text: "API は凍結済みで、1.0 のリリース候補を npm の next タグで公開しています。Rust のインストールは不要です。", notes: "リリースノート（英語）" },
      chart: {
        label: "JavaScript の量を気圧に見立てた地上天気図。低気圧を囲む等圧線は、1本が 1 KB です。最初はこのページを {kb} KB の浅い低気圧として描いています。「JavaScript の天気図」の選択肢で描き直せます。",
        mark: "低",
        h2: "JavaScript の天気図",
        lead: "等圧線は1本で 1 KB。ページが最初に実行する JavaScript の量（gzip 圧縮後）を表します。",
        site: "このページ",
        note: "5つの値は、同じブログのトップページで計測しました（{date}）。Nowaki のルーターはリンクに触れたときに読み込むため、含めていません。",
        method: "計測方法",
        storm: "同じブログを<wbr>5つの<wbr>フレームワークで<wbr>作りました。<wbr>等圧線1本が、<wbr>トップページで<wbr>最初に<wbr>実行する JavaScript の 1\u00a0KB です。",
        stormNote: "gzip 圧縮後の値です。<wbr>Nowaki のルーターは<wbr>リンクに<wbr>触れたときに<wbr>読み込むため、<wbr>含めていません。",
      },
      lands: {
        h2: "HTML が先に届き、<wbr>コードは必要になってから動く",
        lead: "アイランドも、ページのほかの部分と同じように最初のレスポンスに HTML で含まれます。いつ動き始めるかは、ディレクティブで指定します。",
        more: "アイランドとハイドレーション（英語）",
        what: "ページの部品",
        cols: ["応答", "読み込み", "アイドル", "表示"],
        rows: [
          { t: "ページ本体", d: "JavaScript 0 KB で、すぐに読める" },
          { t: "<Search client:load />", d: "ページの読み込み後、すぐにハイドレート" },
          { t: "<Chat client:idle />", d: "ブラウザがアイドル状態になったらハイドレート" },
          { t: "<Comments client:visible />", d: "画面に入ったらハイドレート" },
          { t: "<Likes />", d: "Jetstream アイランド。サーバーが応答を続け、コンポーネントのコードは送らない" },
        ],
        key: ["サーバーから届く HTML", "ブラウザで動き始める JavaScript", "サーバーとブラウザのやり取りが続く"],
      },
      weight: {
        h3: "このページの JavaScript は {kb} KB",
        lead: "いま表示しているビルドから算出した値です。アイランドはコピーボタンだけで、天気図も切り替えもアニメーションも、HTML と CSS だけで動いています。ドキュメントの各ページのようにアイランドのないページは、JavaScript を送りません。",
        total: "最初の読み込み（gzip -9）",
        later: "ページルーター（リンクへのホバー、フォーカス、タップで読み込み）",
        roles: { "Island runtime": "アイランドランタイム", "Router core": "ルーターコア", "Page router": "ページルーター", "Preact": "Preact", "Preact hooks": "Preact hooks", "JSX runtime": "JSX ランタイム", "CopyCommand island": "コピーボタンのアイランド" },
      },
      jet: {
        h2: "コンポーネントのコードを<wbr>送らないアイランド",
        lead: "Jetstream アイランドは、状態と handler をサーバーに置きます。クリックがサーバーに届くとアイランドを再レンダリングし、{live} KB のランタイムが新しい HTML をその場で反映します。",
        more: "Jetstream の仕組み",
        browser: "ブラウザ",
        browserD: "コンポーネントのコードは 0 バイト",
        server: "サーバー",
        serverD: "handler を実行し、アイランドをレンダリング",
        like: "いいね",
        liked: "いいね済み",
        press: "いいね（Jetstream アイランドのシミュレーション）",
        steps: [
          { t: "クリック", d: "data-live=\"like\"" },
          { t: "イベント", d: "ソケットで送信" },
          { t: "レンダリング", d: "新しい状態に署名" },
          { t: "パッチ", d: "HTML で返送" },
          { t: "反映", d: "その場で更新" },
        ],
        note: "CSS によるシミュレーションです。流れを追えるように、実際より遅くしています。",
        points: [
          { t: "フォームと入力", d: "submit、input、change のイベントに対応しています。キー付きの行は、要素を保ったまま更新されます。" },
          { t: "rooms と live query", d: "同じ room のタブは1つの状態を共有します。サーバー側の変更は <code>publish()</code> で届けます。" },
          { t: "すべてのサーバー環境", d: "<code>nowaki start</code> では WebSocket を使い、デプロイ用のアダプターではイベントごとに POST を1回送ります。" },
        ],
      },
      build: {
        h2: "ルートを書いてから<wbr>公開するまで",
        lead: "パース、バンドル、ハッシュ化は Rust 製の oxc が担当します。レンダリングは Node 上の Preact で行うので、npm パッケージがそのまま使えます。ビルドのたびに、各ルートが送る JavaScript の量も表示します。",
        more: "すべての機能を見る（英語）",
        panes: ["ルートを書く", "アイランドを指定する", "サーバーで動かす"],
        counter: "// ブラウザでハイドレート",
        likes: "// サーバーで動作",
        out: "この例で送られる JavaScript（gzip 圧縮後、0.20.0）",
        live: "0 KB（live）",
      },
      bench: {
        h2: "5つのフレームワークを<wbr>同じブログで比較",
        lead: "検索、並べ替えできる表、サーバーで検証するフォーム、API ルート、全ページ共通のテーマ切り替えを備えた同じブログを作り、1台のマシンで1つずつビルドして動かしました。",
        leads: "Nowaki は {m} 項目のうち {n} 項目で最も良い値でした。JavaScript の量には、リンクに触れたときに読み込むルーターを含めていません。",
        leadsAll: "Nowaki はすべての項目で最も良い値でした。ただし JavaScript の量には、リンクに触れたときに読み込むルーターを含めていません。",
        leastJs: "JavaScript の量は {leader} が最も少なくなっています。",
        tabs: ["1秒あたりのリクエスト数", "静的ビルド", "dev サーバー", "JavaScript の量"],
        notes: [
          "記事ページを毎回レンダリングした場合の値です。各フレームワーク標準のサーバーを、Node のプロセス1つで動かしています。多いほど優れています。",
          "1000ページのブログの全ページを HTML に出力するまでの時間です。短いほど優れています。",
          "コールドスタートから、1000ページのブログの最初のページを返すまでの時間です。短いほど優れています。",
          "Counter のアイランド1つとテーマ切り替えがあるトップページで、ブラウザが実行する JavaScript の合計です（gzip 圧縮後）。Nowaki のルーターはリンクに触れたときに読み込むため、含めていません。少ないほど優れています。",
        ],
        fanout: "1つの変更が1000本の接続に届くまでの時間（p95）。Nowaki 0.16.1 での別の計測です。",
        fanoutMore: "計測の条件",
        ttfb: "記事ページの TTFB（p50）。{other} は {them}\u00a0ms",
        memLeast: "待機時のメモリ使用量。5つのサーバーの中で最少",
        mem: "待機時のメモリ使用量",
        src: "{machine} で計測した中央値です（{date}）。サーバーは5回、ビルドと dev はウォームアップを除く10回計測しました。出典：Tettu0530/nowaki の benchmarks/compare（{commit}）。",
        more: "Nowaki が負けた項目も含む、すべてのベンチマーク",
      },
      outlook: {
        h2: "向いている用途と現状",
        lead: "Tettu0530 による個人の OSS で、MIT ライセンスです。API は 0.20 で凍結しました。1.0 までは本番環境の重要な用途ではなく、個人のプロジェクトや検証に使ってください。",
        rows: [
          { sky: "clear", t: "快晴：向いている用途", items: ["コンテンツとサーバーのデータが中心のページ", "全ページにクライアントのランタイムを載せずに済むフォームや認証"] },
          { sky: "cloud", t: "くもり：1.0 までに残っていること", items: ["リリース候補（npm の next タグ）を、API の変更なしで14日以上公開", "ドキュメントと移行ガイドの完成", "1.0 のベンチマーク計測"] },
          { sky: "rain", t: "雨：まだ向いていない用途", items: ["ほぼすべての画面が状態を持つアプリ", "本番環境のミッションクリティカルな用途（1.0 まで）"] },
        ],
        roadmap: "ロードマップ（英語）",
        astro: "Astro からの移行ガイド（英語）",
        next: "Next.js からの移行ガイド（英語）",
      },
      close: { h2: "コマンド1つで<wbr>はじめる", lead: "Rust のインストールは不要です。新しいページの JavaScript は、アイランドを指定するまで 0 KB です。", mark: "高" },
    },
    benchPage: {
      title: "ベンチマーク · Nowaki",
      desc: "nowaki.dev に載せている数値と計測方法の一覧です。小さなアプリでの開発・ビルドの時間、1〜1000ページのブログ、各フレームワークの本番サーバーを、Astro、SvelteKit、Next.js、Nuxt と比較しています。",
      h1: "5つのフレームワークの<wbr>計測結果",
      lead: "nowaki.dev に載せている数値は、すべてこのページの計測によるものです。小さなアプリでの開発・ビルドの時間、1〜1000ページのブログ、各フレームワーク標準の本番サーバーを、1台のマシンで1つずつ計測しました。Nowaki に不利な結果も、そのまま載せています。",
      back: "トップページに戻る",
      method: "計測スクリプトと生データ（英語）",
    },
    docsSite: {
      h2: "ドキュメントサイトでの Astro との比較",
      lead: "同じドキュメントサイトを両方で作りました。Markdown と MDX のエントリーからなる型付きのコンテンツコレクションで、エントリーごとにハイライト付きのコードブロック3つと手元の写真1枚があり、sitemap を生成して静的に出力します。Nowaki は組み込みの機能だけを使っています。",
      group: "{n} エントリー",
      cold: "キャッシュなし",
      warm: "キャッシュあり",
      slower: "キャッシュなしでは、Nowaki のほうが遅くなります。AVIF のエンコードは WebP よりはるかに時間がかかり、Nowaki は C のコーデックを使わないため、sharp や libwebp を使えないからです。キャッシュがあれば、どの規模でも Nowaki のほうが速くなります（{min}〜{max} 倍）。",
      js: "Markdown のエントリー、MDX のエントリー、ドキュメントの一覧のどのページでも、最初に読み込む JavaScript は Nowaki が {nowaki} KB、Astro が {astro} KB です。",
      note: "{machine} で、ウォームアップのあと5回計測した中央値です（{date}）。キャッシュなしは出力と各フレームワークのキャッシュをすべて消してから、キャッシュありはキャッシュを残して計測しました。Nowaki は {nowaki}、Astro は {astro} です。",
      method: "ドキュメントサイトのベンチマークと生データ（英語）",
      guide: "Astro からの移行ガイド（英語）",
    },
  },
} as const;

export function headFor(locale: Locale): string {
  const s = STRINGS[locale];
  const url = locale === "ja" ? "https://nowaki.dev/ja/" : "https://nowaki.dev/";
  return `
<meta name="description" content="${s.desc}" />
${THEME_COLOR}
${FAVICON}
<meta property="og:type" content="website" />
<meta property="og:title" content="${s.ogTitle}" />
<meta property="og:description" content="${s.desc}" />
<meta property="og:image" content="https://nowaki.dev/og.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Calm pages. JavaScript only where you mark it. A weather chart with a low marked in KB of JavaScript." />
<meta property="og:locale" content="${locale === "ja" ? "ja_JP" : "en_US"}" />
<meta property="og:url" content="${url}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="alternate" hreflang="en" href="https://nowaki.dev/" />
<link rel="alternate" hreflang="ja" href="https://nowaki.dev/ja/" />
<link rel="alternate" hreflang="x-default" href="https://nowaki.dev/" />
${FONT_PRELOADS}
<style>${BASE_CSS}${HOME_CSS}</style>`;
}

/** <head> for an explainer page: /<slug>/ in English, /ja/<slug>/ in Japanese. */
export function explainerHead(locale: Locale, slug: string, title: string, desc: string): string {
  const en = `https://nowaki.dev/${slug}/`;
  const ja = `https://nowaki.dev/ja/${slug}/`;
  return `
<meta name="description" content="${desc}" />
${THEME_COLOR}
${FAVICON}
<meta property="og:type" content="article" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${desc}" />
<meta property="og:image" content="https://nowaki.dev/og.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Calm pages. JavaScript only where you mark it. A weather chart with a low marked in KB of JavaScript." />
<meta property="og:locale" content="${locale === "ja" ? "ja_JP" : "en_US"}" />
<meta property="og:url" content="${locale === "ja" ? ja : en}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="alternate" hreflang="en" href="${en}" />
<link rel="alternate" hreflang="ja" href="${ja}" />
<link rel="alternate" hreflang="x-default" href="${en}" />
${FONT_PRELOADS}
<style>${BASE_CSS}${PAGE_CSS}</style>`;
}
