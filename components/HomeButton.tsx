"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { replayPreloader } from "./replayPreloader";

export default function HomeButton() {
  const onHome = usePathname() === "/";
  return (
    <Link className="btn icon back" href="/" aria-label="Home" title="Home"
      // Already on the home page: the link alone wouldn't move, so go back to the top.
      onClick={(e) => { replayPreloader(e); if (onHome) scrollTo({ top: 0 }); }}>
      <img src="/icons/home.svg" alt="" width={20} height={20} />
    </Link>
  );
}
