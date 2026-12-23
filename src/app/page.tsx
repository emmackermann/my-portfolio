import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProjects, getSite } from "@/sanity/data";

export default async function HomePage() {
  const [site, projects] = await Promise.all([getSite(), getProjects()]);
  const featured = projects.slice(0, 6);

  return (
    <div className="flex flex-col gap-24">
      <section className="relative flex min-h-[calc(100svh-4rem)] items-end">
        <Image
          src="https://picsum.photos/seed/showreel/2400/1350"
          alt=""
          fill
          preload
          sizes="100vw"
          quality={90}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/20" />
        <Container className="relative w-full pb-20 sm:pb-28">
          <p className="mb-4 text-lg">
            {site.role}
          </p>
          <h1 className="max-w-3xl text-5xl text-balance sm:text-6xl lg:text-7xl">
            Color that serves the story.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground/80">
            {site.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/color-grading"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base")}
            >
              View portfolio
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 bg-transparent px-6 text-base",
              )}
            >
              Get in touch
            </Link>
          </div>
        </Container>
      </section>

      {featured.length > 0 && (
        <Container className="flex flex-col gap-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl">Selected work</h2>
            <Link
              href="/color-grading"
              className="text-foreground/75 underline decoration-brand underline-offset-8 transition-colors hover:text-foreground"
            >
              All projects
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container className="grid gap-10 md:grid-cols-2 md:gap-16">
        <h2 className="text-3xl text-balance sm:text-4xl">
          From dailies to final deliverables.
        </h2>
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-foreground/85">
          <p>
            I work closely with directors and cinematographers to build looks
            that feel intentional — from early look development and show LUTs
            through to the final HDR and SDR masters.
          </p>
          <Link
            href="/services"
            className="w-fit text-brand underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand"
          >
            Services & workflow
          </Link>
        </div>
      </Container>
    </div>
  );
}
