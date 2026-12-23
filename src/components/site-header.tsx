import Link from "next/link";

import { Container } from "@/components/container";
import { MainNav, MobileNav } from "@/components/main-nav";
import { getSite } from "@/sanity/data";

export async function SiteHeader() {
  const site = await getSite();

  return (
    <header className="sticky top-0 z-40 bg-background">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-medium tracking-tight">
          {site.brand}
        </Link>
        <MainNav />
        <MobileNav brand={site.brand} />
      </Container>
    </header>
  );
}
