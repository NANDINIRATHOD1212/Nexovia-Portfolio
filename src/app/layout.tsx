import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { EnquiryProvider } from "@/components/forms/EnquiryContext";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { serviceMenu } from "@/content/services";
import { site } from "@/content/site";
import { organisationSchema, pageMetadata } from "@/lib/seo";
import "./globals.css";

const sora = localFont({
  src: "./fonts/sora-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#1F4FE0" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={`${sora.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={organisationSchema} />
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <EnquiryProvider>
          <Header menu={serviceMenu} />
          <main id="main" tabIndex={-1}>
            {children}
            <Contact />
          </main>
          <Footer />
          <WhatsAppButton />
          <ScrollReveal />
        </EnquiryProvider>
      </body>
    </html>
  );
}
