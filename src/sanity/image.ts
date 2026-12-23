import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

import { dataset, projectId } from "./client";

const builder = createImageUrlBuilder({ projectId, dataset });

/** 16:9 frame that respects the crop and hotspot set in the Studio. */
export function frameUrl(source: SanityImageSource) {
  return builder.image(source).width(1920).height(1080).fit("crop").url();
}
