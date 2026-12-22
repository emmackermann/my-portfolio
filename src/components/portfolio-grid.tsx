"use client";

import { useState } from "react";

import { ProjectCard } from "@/components/project-card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { categories, type Category, type Project } from "@/lib/projects";

const ALL = "All";
type Filter = Category | typeof ALL;

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>(ALL);

  const visible =
    filter === ALL
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <div className="flex flex-col gap-12">
      <ToggleGroup
        aria-label="Filter projects by category"
        value={[filter]}
        onValueChange={(value) => {
          // Single-select: ignore attempts to deselect the active filter.
          if (value.length > 0) setFilter(value[0] as Filter);
        }}
        spacing={2}
        className="mx-auto w-auto max-w-full flex-wrap justify-center gap-x-2 gap-y-1"
      >
        {[ALL, ...categories].map((category) => (
          <ToggleGroupItem
            key={category}
            value={category}
            className="h-9 px-3 text-base font-extralight text-foreground/75 hover:bg-transparent hover:text-foreground data-pressed:bg-transparent data-pressed:text-foreground data-pressed:underline data-pressed:decoration-brand data-pressed:underline-offset-8"
          >
            {category}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.slug} className="animate-in fade-in duration-500">
            <ProjectCard project={project} eager={index < 6} />
          </li>
        ))}
      </ul>
    </div>
  );
}
