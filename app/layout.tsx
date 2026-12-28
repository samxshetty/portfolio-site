import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import HomeButton from "@/components/HomeButton";
import Preloader from "@/components/Preloader";
import { site } from "@/content/site";
import "./globals.css";

const grotesk = Host_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: site.title,
    description: site.description,
    images: [{ url: "/images/og-preview.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og-preview.jpg"] },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={grotesk.variable}>
      <body>
        <Preloader />
        <HomeButton />
        {children}
      </body>
    </html>
  );
}
