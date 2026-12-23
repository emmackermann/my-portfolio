import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BeforeAfter } from "@/components/before-after";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProject, getProjects } from "@/sanity/data";

export async function generateStaticParams() {
  const projects = await getProjects();
  // Cache Components needs at least one entry; this one renders as a 404.
  if (projects.length === 0) return [{ slug: "__placeholder__" }];

  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/portfolio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};

  return {
    title: project.year ? `${project.title} (${project.year})` : project.title,
    description: project.description,
    openGraph: { images: [project.cover.src] },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const [project, projects] = await Promise.all([
    getProject(slug),
    getProjects(),
  ]);
  if (!project) notFound();

  const index = projects.findIndex((other) => other.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const details = [
    ["Project type", project.projectType],
    ["Date", project.year],
    ["Role", project.role],
  ].filter(([, value]) => value);

  return (
    <article className="flex flex-col gap-16 pt-12 sm:pt-16">
      <Container className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl text-balance sm:text-5xl">{project.title}</h1>
          <dl className="flex flex-col gap-2 text-lg">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="inline text-muted-foreground">{label}: </dt>
                <dd className="inline">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-2">
            {project.categories.map((category) => (
              <Badge key={category} variant="outline">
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
              href={project.link.url}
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
        <BeforeAfter
          src={project.cover.src}
          alt={project.cover.alt}
          beforeSrc={project.ungradedSrc}
        />
      </Container>

      {project.stills.length > 0 && (
        <Container>
          <h2 className="sr-only">Stills</h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {project.stills.map((still) => (
              <li key={still.key} className="relative aspect-video bg-muted">
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 100vw"
                  placeholder={still.lqip ? "blur" : "empty"}
                  blurDataURL={still.lqip}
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
