import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Newsreader } from "next/font/google";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSite } from "@/sanity/data";
import { SanityLive } from "@/sanity/live";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
});

// Titles only. The optical size axis gives large headings a finer, sharper cut.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.brand} — ${site.role}`,
      template: `%s — ${site.brand}`,
    },
    description: site.description,
    openGraph: {
      type: "website",
      siteName: site.brand,
      title: `${site.brand} — ${site.role}`,
      description: site.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${hostGrotesk.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SanityLive />
      </body>
    </html>
  );
}
