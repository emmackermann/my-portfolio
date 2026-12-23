import type { SanityImageSource } from "@sanity/image-url";
import { cacheLife } from "next/cache";

import { site } from "@/lib/site";

import { frameUrl, imageUrl } from "./image";
import { sanityFetch } from "./live";
import {
  ABOUT_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
  CV_QUERY,
  HOME_PAGE_QUERY,
  PROJECTS_QUERY,
  PROJECT_QUERY,
  SERVICES_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
} from "./queries";

export type Still = { src: string; alt: string; lqip?: string };

export type ProjectSummary = {
  slug: string;
  title: string;
  categories: string[];
  cover: Still;
};

export type Project = ProjectSummary & {
  year: number | null;
  projectType: string | null;
  role: string | null;
  description: string | null;
  link: { label: string; url: string } | null;
  /** Ungraded version of the cover, for the before/after comparison. */
  ungradedSrc?: string;
  stills: (Still & { key: string })[];
};

export type CvSection = {
  key: string;
  title: string;
  entries: {
    key: string;
    title: string;
    /** For example "2019", "2016–2019" or "2021–present". */
    period: string | null;
    place: string;
    description: string | null;
  }[];
};

const published = { perspective: "published", stega: false } as const;

// `<SanityLive />` refreshes content the moment it is published, but only while
// someone has the site open. This covers changes made when nobody does.
const fallbackLife = { revalidate: 15 * 60 };

export async function getProjects(): Promise<ProjectSummary[]> {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({ query: PROJECTS_QUERY, ...published });

  return data.flatMap((project) =>
    project.slug && project.coverImage
      ? {
          slug: project.slug,
          title: project.title ?? "Untitled",
          categories: compact(project.categories),
          cover: toStill(project.coverImage, `Still from ${project.title}`),
        }
      : [],
  );
}

export async function getProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({
    query: PROJECT_QUERY,
    params: { slug },
    ...published,
  });
  if (!data?.slug || !data.coverImage) return null;

  return {
    slug: data.slug,
    title: data.title ?? "Untitled",
    year: data.year,
    projectType: data.projectType,
    role: data.role,
    description: data.description,
    link: data.link?.url
      ? { label: data.link.label ?? "View project", url: data.link.url }
      : null,
    categories: compact(data.categories),
    cover: toStill(data.coverImage, `Still from ${data.title}`),
    ungradedSrc: data.ungradedImage?.asset
      ? frameUrl(data.ungradedImage as SanityImageSource)
      : undefined,
    stills: (data.stills ?? []).map((still, i) => ({
      key: still._key,
      ...toStill(still, `${data.title}, still ${i + 2}`),
    })),
  };
}

export async function getHomePage() {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY, ...published });

  return {
    headline: data?.headline ?? null,
    heroSrc: data?.heroImage?.asset
      ? imageUrl(data.heroImage as SanityImageSource, 2400, 1350)
      : null,
    introTitle: data?.introTitle ?? null,
    introText: toParagraphs(data?.introText),
  };
}

export async function getAboutPage() {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({ query: ABOUT_PAGE_QUERY, ...published });

  return {
    portrait: data?.portrait?.asset
      ? {
          src: imageUrl(data.portrait as SanityImageSource, 1200, 1500),
          alt: data.portrait.alt,
        }
      : null,
    text: toParagraphs(data?.text),
    tools: data?.tools ?? [],
  };
}

export async function getServicesPage() {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({
    query: SERVICES_PAGE_QUERY,
    ...published,
  });

  return {
    services: data?.services ?? [],
    workflow: data?.workflow ?? [],
    closingTitle: data?.closingTitle ?? null,
  };
}

export async function getContactPage() {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({
    query: CONTACT_PAGE_QUERY,
    ...published,
  });

  return { text: toParagraphs(data?.text) };
}

/** CV sections in Studio order, leaving out sections without entries. */
export async function getCv(): Promise<CvSection[]> {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({ query: CV_QUERY, ...published });

  return (data?.sections ?? []).flatMap((section) => {
    const entries = (section.entries ?? []).flatMap((entry) =>
      entry.title
        ? {
            key: entry._key,
            title: entry.title,
            period: formatPeriod(entry),
            place: compact([entry.organization, entry.location]).join(", "),
            description: entry.description,
          }
        : [],
    );

    return section.title && entries.length > 0
      ? { key: section._key, title: section.title, entries }
      : [];
  });
}

/** Site details from the Studio, falling back to `lib/site` for empty fields. */
export async function getSite() {
  "use cache";
  cacheLife(fallbackLife);
  const { data } = await sanityFetch({
    query: SITE_SETTINGS_QUERY,
    ...published,
  });

  return {
    ...site,
    name: data?.name ?? site.name,
    brand: data?.brand ?? site.brand,
    role: data?.role ?? site.role,
    description: data?.description ?? site.description,
    email: data?.email ?? site.email,
    phone: data?.phone ?? site.phone,
    location: data?.location ?? site.location,
    socials: data?.socials
      ? data.socials.flatMap(({ label, url }) =>
          label && url ? { label, href: url } : [],
        )
      : [...site.socials],
  };
}

function compact(values: (string | null)[] | null) {
  return (values ?? []).filter((value) => value !== null);
}

/** Splits a multi-line text field at its empty lines. */
function toParagraphs(text: string | null | undefined) {
  return (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function formatPeriod({
  startYear,
  endYear,
  isOngoing,
}: {
  startYear: number | null;
  endYear: number | null;
  isOngoing: boolean | null;
}) {
  if (!startYear) return null;
  if (isOngoing) return `${startYear}–present`;
  return endYear && endYear !== startYear
    ? `${startYear}–${endYear}`
    : `${startYear}`;
}

function toStill(
  image: { alt: string | null; lqip: string | null },
  fallbackAlt: string,
): Still {
  return {
    src: frameUrl(image as SanityImageSource),
    alt: image.alt ?? fallbackAlt,
    lqip: image.lqip ?? undefined,
  };
}
