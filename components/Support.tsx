// "Supported by Ungrange": the credit under the landing headline and in every footer. The wordmark is
// Ungrange's own (viewBox 1284 x 100, letters only) and takes the text colour. The words stay in
// English on the Japanese pages too.
const UNGRANGE = "https://ungrange.com";
const G = "M150,0 V22 H42 A20,20 0 0 0 22,42 V58 A20,20 0 0 0 42,78 H108 A20,20 0 0 0 128,58 V36.8 H150 V58 A42,42 0 0 1 108,100 H42 A42,42 0 0 1 0,58 V42 A42,42 0 0 1 42,0 Z M74.1,36.8 H100.5 V63.2 H74.1 Z";
const N = "M118,0 H140 V100 H118 Z M0,0 H34.32 L140,100 H105.68 Z";

export default function Support({ class: cls = "" }: { class?: string }) {
  return (
    <p class={`by ${cls}`}>
      <a href={UNGRANGE} lang="en">
        Supported by
        <svg viewBox="0 0 1284 100" role="img" aria-label="Ungrange" fill="currentColor">
          <path d="M0,0 H22 V58 A20,20 0 0 0 42,78 H108 A20,20 0 0 0 128,58 V0 H150 V58 A42,42 0 0 1 108,100 H42 A42,42 0 0 1 0,58 Z" />
          <path transform="translate(128 0)" d={N} />
          <path transform="translate(294 0)" d={G} />
          <path
            transform="translate(470 0)"
            fill-rule="evenodd"
            d="M0,0 H109.5 A30.5,30.5 0 0 1 140,30.5 A30.5,30.5 0 0 1 109.5,61.0 H22 V100 H0 Z M22,22 H109.5 A8.5,8.5 0 0 1 118.0,30.5 A8.5,8.5 0 0 1 109.5,39.0 H22 Z"
          />
          <path transform="translate(470 0)" d="M69.75,50 H100 L140,100 H109.75 Z" />
          <path transform="translate(636 0)" d="M61.25,0 H88.75 L27.5,100 H0 Z M61.25,0 H88.75 L150,100 H122.5 Z" />
          <path transform="translate(636 0)" d="M64.45,56 L85.55,56 L99.025,78 L50.975,78 Z" />
          <path transform="translate(812 0)" d={`M0,0 H22 V100 H0 Z ${N}`} />
          <path transform="translate(978 0)" d={G} />
          <path transform="translate(1154 0)" d="M0,0 H130 V22 H0 Z M0,39.0 H118 V61.0 H0 Z M0,78 H130 V100 H0 Z" />
        </svg>
      </a>
    </p>
  );
}
