import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Separator />
        <div className="flex flex-col items-center gap-6 py-12 text-center">
          <a
            href={`mailto:${site.email}`}
            className="text-lg transition-colors hover:text-brand"
          >
            {site.email}
          </a>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="text-lg transition-colors hover:text-brand"
          >
            {site.phone}
          </a>
          <ul className="flex gap-6 text-sm text-muted-foreground">
            {site.socials.map((social) => (
              <li key={social.label}>
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-foreground"
                >
                  {social.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
