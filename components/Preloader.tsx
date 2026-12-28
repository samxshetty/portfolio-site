import Image from "next/image";
import { quotes, site } from "@/content/site";

// Runs while the page is still being read, so the right quote is there from the
// first frame, and again on each replay (see replayPreloader.ts). It never picks the same quote twice in a row.
const pickQuote = `(window.pickQuote = () => {
  const quotes = ${JSON.stringify(quotes).replace(/</g, "\\u003c")};
  let last = -1;
  try { last = Number(localStorage.getItem("quote") ?? -1); } catch {}
  let next = Math.floor(Math.random() * quotes.length);
  if (next === last) next = (next + 1) % quotes.length;
  try { localStorage.setItem("quote", next); } catch {}
  document.getElementById("quote-text").textContent = quotes[next].text;
  document.getElementById("quote-by").textContent = quotes[next].by ?? "";
})()`;

// The animation is all CSS (see "Preloader" in globals.css), so it can never get stuck.
export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="pre-quote">
        <p id="quote-text" suppressHydrationWarning>{quotes[0].text}</p>
        <p id="quote-by" suppressHydrationWarning>{quotes[0].by ?? ""}</p>
        <script dangerouslySetInnerHTML={{ __html: pickQuote }} />
      </div>
      <div className="pre-mark">
        <Image src="/images/avatar.jpg" alt="" width={192} height={192} sizes="128px" preload />
        <svg viewBox="0 0 100 100">
          <rect className="pre-track" x="1" y="1" width="98" height="98" rx="32" pathLength="100" />
          <rect className="pre-line" x="1" y="1" width="98" height="98" rx="32" pathLength="100" />
        </svg>
      </div>
      <p className="pre-name">{site.name}</p>
      <p className="pre-count" />
    </div>
  );
}
