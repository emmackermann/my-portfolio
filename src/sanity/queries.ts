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

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0] {
    headline,
    heroImage { asset, crop, hotspot },
    introTitle,
    introText
  }
`);

export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_type == "aboutPage" && _id == "aboutPage"][0] {
    portrait { asset, crop, hotspot, alt },
    text,
    tools
  }
`);

export const SERVICES_PAGE_QUERY = defineQuery(`
  *[_type == "servicesPage" && _id == "servicesPage"][0] {
    services[] { _key, title, description },
    workflow[] { _key, title, description },
    closingTitle
  }
`);

export const CONTACT_PAGE_QUERY = defineQuery(`
  *[_type == "contactPage" && _id == "contactPage"][0] { text }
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
