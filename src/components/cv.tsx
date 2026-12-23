import type { CvSection } from "@/sanity/data";

export function Cv({ sections }: { sections: CvSection[] }) {
  return (
    <section aria-labelledby="cv" className="flex flex-col gap-10">
      <h2 id="cv" className="text-3xl sm:text-4xl">
        CV
      </h2>
      {sections.map((section) => (
        // Same columns as the portrait and text above, so the edges line up.
        <div
          key={section.key}
          className="grid gap-6 border-t pt-6 md:grid-cols-[2fr_3fr] md:gap-16"
        >
          <h3 className="text-2xl">{section.title}</h3>
          <ul className="flex flex-col gap-8">
            {section.entries.map((entry) => (
              <li
                key={entry.key}
                className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6"
              >
                <p className="text-muted-foreground tabular-nums">
                  {entry.period}
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{entry.title}</p>
                  {entry.place && (
                    <p className="text-muted-foreground">{entry.place}</p>
                  )}
                  {entry.description && (
                    <p className="mt-1 leading-relaxed whitespace-pre-line text-foreground/85">
                      {entry.description}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
