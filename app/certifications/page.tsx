import type { Metadata } from "next";
import Menu from "@/components/Menu";
import Spotlight from "@/components/Spotlight";
import { certifications, site } from "@/content/site";

const title = `Certifications | ${site.name}`;
const description = "Certifications and awards earned by Samridh S Shetty.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/certifications" },
  openGraph: { title, description, url: "/certifications", images: ["/images/og-preview.jpg"] },
};

export default function CertificationsPage() {
  return (
    <>
      <Spotlight />
      <Menu current="certifications" />
      <main className="certs-page">
        <h1>Certifications</h1>
        <ul className="cert-grid">
          {certifications.map((c) => (
            <li key={c.title}>
              <p className="date">{c.date}</p>
              <h2>{c.title}</h2>
              <p>{c.by}</p>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
