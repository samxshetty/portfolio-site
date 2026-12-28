import type { MouseEvent } from "react";

// Plays the loading screen again, with a new quote. Used by the menu items, home button and "View all" buttons.
export function replayPreloader(e: MouseEvent) {
  // Opening in a new tab: that tab shows its own loading screen.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  (window as unknown as { pickQuote?: () => void }).pickQuote?.();
  const root = document.documentElement;
  root.classList.add("pre-reset");
  void root.offsetWidth; // makes the browser drop the finished animations, so they start over
  root.classList.remove("pre-reset");
}
