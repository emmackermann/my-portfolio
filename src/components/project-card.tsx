import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import type { ProjectSummary } from "@/sanity/data";

type ProjectCardProps = {
  project: ProjectSummary;
  /** Set for cards visible in the first viewport so they load eagerly. */
  eager?: boolean;
  className?: string;
};

export function ProjectCard({ project, eager, className }: ProjectCardProps) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn(
        "group relative block aspect-video overflow-hidden rounded-4xl bg-muted outline-none focus-visible:ring-2 focus-visible:ring-brand",
        className,
      )}
    >
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 100vw"
        loading={eager ? "eager" : "lazy"}
        placeholder={project.cover.lqip ? "blur" : "empty"}
        blurDataURL={project.cover.lqip}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/70 p-4 text-center opacity-0 transition-opacity duration-300",
          "group-hover:opacity-100 group-focus-visible:opacity-100",
          // Touch screens have no hover, so keep the caption readable there.
          "pointer-coarse:justify-end pointer-coarse:bg-transparent pointer-coarse:bg-linear-to-t pointer-coarse:from-black/80 pointer-coarse:via-black/0 pointer-coarse:to-black/0 pointer-coarse:opacity-100",
        )}
      >
        <h2 className="text-xl text-white">
          {project.title}
        </h2>
        <p className="text-sm text-white/70">{project.categories.join(" · ")}</p>
      </div>
    </Link>
  );
}
