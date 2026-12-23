import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

import { dataset, projectId } from "./client";

const builder = createImageUrlBuilder({ projectId, dataset });

/** Image at a fixed size that respects the crop and hotspot set in the Studio. */
export function imageUrl(
  source: SanityImageSource,
  width: number,
  height: number,
) {
  return builder.image(source).width(width).height(height).fit("crop").url();
}

/** 16:9 frame for project stills. */
export function frameUrl(source: SanityImageSource) {
  return imageUrl(source, 1920, 1080);
}
