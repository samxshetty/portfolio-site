"use client";

import Link from "next/link";
import { replayPreloader } from "./replayPreloader";

export default function ViewAll({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="btn btn-light view-all" href={href} onClick={replayPreloader}>{children}</Link>;
}
