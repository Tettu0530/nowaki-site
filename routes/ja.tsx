import Landing from "../components/Landing.tsx";
import { STRINGS, headFor } from "../lib/i18n.ts";

export const lang = "ja";
export const title = STRINGS.ja.title;
export const head = headFor("ja");
// Client navigations from this page sweep in like the full page loads do (lib/motion-style.ts).
export const viewTransition = true;

export default function Ja() {
  return <Landing locale="ja" />;
}
