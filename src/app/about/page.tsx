import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/container";
import { Cv } from "@/components/cv";
import { getAboutPage, getCv, getSite } from "@/sanity/data";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    title: "About",
    description: `About ${site.name}, freelance colorist based in ${site.location}.`,
  };
}

export default async function AboutPage() {
  const [site, page, cv] = await Promise.all([
    getSite(),
    getAboutPage(),
    getCv(),
  ]);

  return (
    <Container className="flex flex-col gap-24 pt-12 sm:pt-16">
      <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="relative aspect-4/5 bg-muted">
          {page.portrait && (
            <Image
              src={page.portrait.src}
              alt={page.portrait.alt ?? `Portrait of ${site.name}`}
              fill
              preload
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"
              className="object-cover grayscale"
            />
          )}
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-foreground/85">
          <h1 className="text-4xl text-foreground sm:text-5xl">About</h1>
          {page.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {page.tools.length > 0 && (
            <div className="flex flex-col gap-3 pt-4">
              <h2 className="text-2xl text-foreground">Tools</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base text-muted-foreground">
                {page.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {cv.length > 0 && <Cv sections={cv} />}
    </Container>
  );
}
