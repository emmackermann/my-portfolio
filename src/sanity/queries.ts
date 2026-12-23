import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current) && defined(coverImage.asset)]
  | order(coalesce(order, 9999) asc, year desc, title asc) {
    _id,
    title,
    "slug": slug.current,
    "categories": categories[]->title,
    coverImage { asset, crop, hotspot, alt, "lqip": asset->metadata.lqip }
  }
`);

export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug && defined(coverImage.asset)][0] {
    _id,
    title,
    "slug": slug.current,
    year,
    projectType,
    role,
    description,
    link { label, url },
    "categories": categories[]->title,
    coverImage { asset, crop, hotspot, alt, "lqip": asset->metadata.lqip },
    ungradedImage { asset, crop, hotspot },
    stills[defined(asset)] {
      _key, asset, crop, hotspot, alt, "lqip": asset->metadata.lqip
    }
  }
`);

export const CV_QUERY = defineQuery(`
  *[_type == "cv" && _id == "cv"][0] {
    sections[] {
      _key,
      title,
      entries[] {
        _key,
        title,
        organization,
        location,
        startYear,
        endYear,
        isOngoing,
        description
      }
    }
  }
`);

export const SITE_SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings" && _id == "siteSettings"][0] {
    name,
    brand,
    role,
    description,
    email,
    phone,
    location,
    socials[] { _key, label, url }
  }
`);
