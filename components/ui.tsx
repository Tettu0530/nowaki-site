// Small shared parts: the arrow, raw HTML, a measured bar, the static install command.
import type { ComponentChildren } from "preact";

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg class="arrow" width="15" height="12" viewBox="0 0 15 12" aria-hidden="true" style={back ? "transform:scaleX(-1);margin:0 .4em 0 0" : undefined}>
      <path d="M0 6h13M8 1l5.5 5L8 11" fill="none" stroke="currentColor" stroke-width="2" />
    </svg>
  );
}

export const html = (s: string) => ({ dangerouslySetInnerHTML: { __html: s } });

/** One measured value, drawn to scale. `us` marks Nowaki. */
export function Bar({ label, version, value, width, us }: { label: string; version?: string; value: ComponentChildren; width: number; us: boolean }) {
  return (
    <div class={`bar${us ? " is-us" : ""}`}>
      <span class="bar__label">
        {label}
        {version ? <small> {version}</small> : null}
      </span>
      <span class="bar__val">{value}</span>
      <div class="bar__track">
        <div class="bar__fill" style={`width:${Math.max(width * 100, 0.6).toFixed(1)}%`} />
      </div>
    </div>
  );
}

/** The install command as plain text, for pages that ship no JavaScript. */
export function Command() {
  return (
    <p class="copybar copybar--static">
      <span class="copybar__prompt" aria-hidden="true">
        $
      </span>
      <code class="copybar__cmd">npm create nowaki@latest</code>
    </p>
  );
}
