import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BeforeAfter } from "@/components/before-after";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title} (${project.year})`,
    description: project.description,
    openGraph: { images: [project.stills[0]] },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const [cover, ...gallery] = project.stills;

  return (
    <article className="flex flex-col gap-16 pt-12 sm:pt-16">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl text-balance sm:text-5xl">{project.title}</h1>
          <dl className="flex flex-col gap-3 font-heading text-xl">
            <div>
              <dt className="inline">Project type: </dt>
              <dd className="inline">{project.type}</dd>
            </div>
            <div>
              <dt className="inline">Date: </dt>
              <dd className="inline">{project.year}</dd>
            </div>
            <div>
              <dt className="inline">Role: </dt>
              <dd className="inline">{project.role}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2">
            {project.categories.map((category) => (
              <Badge key={category} variant="outline" className="font-light">
                {category}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5 md:pt-20">
          <p className="leading-relaxed text-foreground/90">
            {project.description}
          </p>
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-brand underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand"
            >
              {project.link.label}
              <ArrowUpRightIcon className="size-3.5" />
            </a>
          )}
        </div>
      </Container>

      <Container>
        <BeforeAfter src={cover} alt={`Still from ${project.title}`} />
      </Container>

      {gallery.length > 0 && (
        <Container>
          <h2 className="sr-only">Stills</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {gallery.map((still, i) => (
              <li key={still} className="relative aspect-video bg-muted">
                <Image
                  src={still}
                  alt={`${project.title}, still ${i + 2}`}
                  fill
                  sizes="(min-width: 1280px) 608px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container>
        <Separator />
        <nav
          aria-label="More projects"
          className="flex items-center justify-between gap-4 pt-8"
        >
          <Link
            href={`/portfolio/${previous.slug}`}
            className="group flex max-w-[45%] items-center gap-2 text-foreground/75 transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon className="size-4 shrink-0 transition-transform group-hover:-translate-x-1" />
            <span className="truncate">{previous.title}</span>
          </Link>
          <Link
            href="/color-grading"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            All projects
          </Link>
          <Link
            href={`/portfolio/${next.slug}`}
            className="group flex max-w-[45%] items-center gap-2 text-right text-foreground/75 transition-colors hover:text-foreground"
          >
            <span className="truncate">{next.title}</span>
            <ArrowRightIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </nav>
      </Container>
    </article>
  );
}
