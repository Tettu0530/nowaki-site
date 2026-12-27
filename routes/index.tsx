import Landing from "../components/Landing.tsx";
import { STRINGS, headFor } from "../lib/i18n.ts";

export const lang = "en";
export const title = STRINGS.en.title;
export const head = headFor("en");
// Client navigations from this page sweep in like the full page loads do (lib/motion-style.ts).
export const viewTransition = true;

export default function En() {
  return <Landing locale="en" />;
}
