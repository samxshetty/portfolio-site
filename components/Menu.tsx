"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/content/site";
import { replayPreloader } from "./replayPreloader";

// `current` fixes the highlighted item on pages that aren't the home page.
export default function Menu({ current }: { current?: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(current ?? sections[0].id);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // Track the section currently crossing the upper part of the screen.
  useEffect(() => {
    if (current) return;
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let found = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) found = id;
      }
      setActive(atEnd ? sections[sections.length - 1].id : found);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", escape);
    return () => {
      removeEventListener("pointerdown", outside);
      removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className={open ? "menu open" : "menu"} ref={root}>
      <button className="menu-bar" ref={button} type="button" aria-expanded={open}
        aria-controls="menu-panel" onClick={() => setOpen(!open)}>
        <span className="menu-icon" aria-hidden="true" />
        {open ? "Close" : "Menu"}
      </button>
      <nav className="menu-panel" id="menu-panel" aria-label="Main" inert={!open}>
        <ul>
          {sections.map(({ id, label }) => (
            <li key={id}>
              <Link href={`/#${id}`} aria-current={active === id ? "true" : undefined}
                onClick={(e) => { replayPreloader(e); setOpen(false); }}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
