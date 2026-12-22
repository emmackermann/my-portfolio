import type { MetadataRoute } from "next";

import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...site.nav.map((item) => item.href)].map((path) => ({
    url: `${site.url}${path}`,
  }));
  const projectPages = projects.map((project) => ({
    url: `${site.url}/portfolio/${project.slug}`,
  }));

  return [...pages, ...projectPages];
}
