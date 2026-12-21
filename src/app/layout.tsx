import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import { siteConfig } from "@/lib/seo/config";
import { JsonLd } from "@/components/seo/JsonLd";
import { coverage } from "@/content/catering";
import { organizationNode, schemaGraph, websiteNode } from "@/lib/seo/structured-data";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
  robots: { index: false, follow: false },
  ...(siteConfig.url ? { metadataBase: new URL(siteConfig.url) } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${dmSans.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Header />
        {children}
        <Footer />
        <JsonLd data={schemaGraph(organizationNode(coverage.areas), websiteNode())} />
      </body>
    </html>
  );
}
