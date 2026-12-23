import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/container";
import { Cv } from "@/components/cv";
import { getCv, getSite } from "@/sanity/data";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();

  return {
    title: "About",
    description: `About ${site.name}, freelance colorist based in ${site.location}.`,
  };
}

const tools = [
  "DaVinci Resolve Studio",
  "Baselight",
  "Dolby Vision",
  "ACES",
  "Remote grading sessions",
];

export default async function AboutPage() {
  const [site, cv] = await Promise.all([getSite(), getCv()]);

  return (
    <Container className="flex flex-col gap-24 pt-12 sm:pt-16">
      <div className="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <div className="relative aspect-4/5 bg-muted">
          <Image
            src="https://picsum.photos/seed/portrait/1200/1500"
            alt={`Portrait of ${site.name}`}
            fill
            preload
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 100vw"
            className="object-cover grayscale"
          />
        </div>
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-foreground/85">
          <h1 className="text-4xl text-foreground sm:text-5xl">About</h1>
          <p>
            I’m {site.name}, a freelance colorist based in {site.location},
            working with filmmakers, agencies and production companies
            worldwide.
          </p>
          <p>
            My background is in cinematography, which shapes how I approach the
            grade: I see color as part of the storytelling, not a filter on top
            of it. Whether it’s a feature documentary, a music video or a
            high-end commercial, my aim is a look that feels inevitable — as if
            the film could never have looked any other way.
          </p>
          <p>
            I grade in a calibrated suite and also offer remote sessions with
            real-time streaming, so you can supervise from anywhere.
          </p>
          <div className="flex flex-col gap-3 pt-4">
            <h2 className="text-2xl text-foreground">Tools</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base text-muted-foreground">
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {cv.length > 0 && <Cv sections={cv} />}
    </Container>
  );
}
