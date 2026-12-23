import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { getProjects } from "@/sanity/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages = ["", ...site.nav.map((item) => item.href)].map((path) => ({
    url: `${site.url}${path}`,
  }));
  const projectPages = projects.map((project) => ({
    url: `${site.url}/portfolio/${project.slug}`,
  }));

  return [...pages, ...projectPages];
}
