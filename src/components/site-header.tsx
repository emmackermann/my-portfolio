import Link from "next/link";

import { MainNav, MobileNav } from "@/components/main-nav";
import { site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-light tracking-tight sm:text-2xl"
        >
          {site.brand}
        </Link>
        <MainNav />
        <MobileNav />
      </div>
    </header>
  );
}
