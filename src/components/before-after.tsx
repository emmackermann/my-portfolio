"use client";

import Image from "next/image";
import { useId, useState } from "react";

type BeforeAfterProps = {
  src: string;
  alt: string;
  /**
   * Optional real ungraded frame. Without it, the "before" side is simulated
   * with a flat, log-like CSS filter on the graded still.
   */
  beforeSrc?: string;
};

export function BeforeAfter({ src, alt, beforeSrc }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const id = useId();

  return (
    <figure className="flex flex-col gap-3">
      <div className="relative aspect-video select-none overflow-hidden bg-muted">
        <Image
          src={src}
          alt={`${alt} — graded`}
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          quality={90}
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc ?? src}
            alt={`${alt} — ungraded`}
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            quality={90}
            className="object-cover"
            style={
              beforeSrc
                ? undefined
                : { filter: "saturate(0.35) contrast(0.68) brightness(1.12)" }
            }
          />
        </div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/50 text-xs text-white backdrop-blur">
            ⇆
          </div>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 bg-black/60 px-2 py-1 text-xs tracking-widest text-white uppercase">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 bg-black/60 px-2 py-1 text-xs tracking-widest text-white uppercase">
          After
        </span>

        {/* A native range input keeps the slider keyboard- and screen-reader-accessible. */}
        <label htmlFor={id} className="sr-only">
          Before and after comparison position
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="text-sm text-muted-foreground">
        Drag to compare the ungraded frame with the final grade.
      </figcaption>
    </figure>
  );
}
