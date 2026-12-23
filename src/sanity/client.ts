import { createClient } from "next-sanity";

// Not secret: both values are visible in every request the browser makes. The
// env vars only exist to point a deployment at another project or dataset.
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "0l8ma75p";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-22",
  useCdn: true,
});
