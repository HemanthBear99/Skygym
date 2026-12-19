import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import { createRoot } from "react-dom/client";
import App from "./App";
try {
  if (
    !sessionStorage.sky &&
    !location.hash &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<div class="intro" aria-hidden="true"><div><span>SKY GYM</span></div></div>',
    );
    sessionStorage.sky = "1";
    setTimeout(() => document.querySelector(".intro")?.remove(), 1250);
  }
} catch {
  /* Session storage may be disabled */
}
createRoot(document.getElementById("root")!).render(<App />);
