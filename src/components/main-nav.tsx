"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    // Project detail pages belong to the portfolio section.
    (href === "/color-grading" && pathname.startsWith("/portfolio/"));
}

export function MainNav() {
  const isActive = useIsActive();

  return (
    <nav aria-label="Main" className="hidden md:block">
      <ul className="flex items-center gap-8">
        {site.nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "text-foreground/70 transition-colors hover:text-foreground",
                "aria-[current=page]:text-foreground aria-[current=page]:underline aria-[current=page]:decoration-brand aria-[current=page]:underline-offset-8",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileNav({ brand }: { brand: string }) {
  const isActive = useIsActive();

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="md:hidden"
            aria-label="Open menu"
          />
        }
      >
        <MenuIcon className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="w-full bg-background sm:max-w-sm">
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="font-sans text-lg font-medium tracking-tight">{brand}</SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="px-6">
          <ul className="flex flex-col gap-6">
            {site.nav.map((item) => (
              <li key={item.href}>
                <SheetClose
                  nativeButton={false}
                  render={
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className="text-3xl font-medium tracking-tight text-foreground/80 transition-colors hover:text-foreground aria-[current=page]:text-brand"
                    />
                  }
                >
                  {item.label}
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
