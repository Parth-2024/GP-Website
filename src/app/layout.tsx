import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { Stage } from "@/components/stage/Stage";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline.replace(/\.$/, "")}`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.name,
    description: SITE.description,
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${SITE.name}. ${SITE.tagline}` }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#051326" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-tone="dark" suppressHydrationWarning>
      <body>
        <a href="#content" className="cut-sm fixed top-3 left-3 z-50 -translate-y-24 bg-white px-5 py-3 font-semibold text-navy focus:translate-y-0">
          Skip to content
        </a>
        <Stage />
        <Header />
        <main id="content" tabIndex={-1} className="relative outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
