import type { Metadata } from "next";
import Link from "next/link";
import Menu from "@/components/Menu";
import Spotlight from "@/components/Spotlight";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  description: "This page doesn't exist.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <Spotlight />
      <Menu current="none" />
      <main className="missing">
        <p className="missing-code" aria-hidden="true">404</p>
        <h1>Page not found</h1>
        <p>This page doesn&apos;t exist, or it has moved.</p>
        <div className="links">
          <Link className="btn btn-light" href="/">Back to home</Link>
          <Link className="btn" href="/projects">See my projects</Link>
        </div>
      </main>
    </>
  );
}
