import type { Metadata } from "next";
import Carousel from "@/components/Carousel";
import Menu from "@/components/Menu";
import Spotlight from "@/components/Spotlight";
import { projects, site } from "@/content/site";

const title = `Projects | ${site.name}`;
const description = "Full-stack web apps, event platforms and machine learning tools built by Samridh S Shetty.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title, description, url: "/projects", images: ["/images/og-preview.jpg"] },
};

export default function ProjectsPage() {
  return (
    <>
      <Spotlight />
      <Menu current="projects" />
      <main className="projects-page"><Carousel projects={projects} /></main>
    </>
  );
}
