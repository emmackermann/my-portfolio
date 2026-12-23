import { defineLive } from "next-sanity/live";

import { client } from "./client";

// The dataset is public and only published content is read, so no token is
// needed. Add a `serverToken` if draft previews are ever introduced.
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: false,
  browserToken: false,
});
