export const categories = [
  "Commercial",
  "Documentaries",
  "Feature Films",
  "Music Videos",
  "Short Films",
  "Television",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  year: number;
  categories: Category[];
  type: string;
  role: string;
  description: string;
  /** First entry is used as the cover still. */
  stills: string[];
  link?: { label: string; href: string };
};

// Placeholder frames — replace with your own graded stills (e.g. /stills/<slug>/01.jpg).
const stills = (seed: string, count = 4) =>
  Array.from(
    { length: count },
    (_, i) => `https://picsum.photos/seed/${seed}-${i + 1}/1920/1080`,
  );

export const projects: Project[] = [
  {
    slug: "the-quiet-hours",
    title: "The Quiet Hours",
    year: 2026,
    categories: ["Feature Films"],
    type: "Feature film",
    role: "Colorist",
    description:
      "A night-shift nurse in a coastal town begins to suspect that her patients are disappearing. Graded with a cold sodium-vapour palette that slowly warms as the story finds its heart.",
    stills: stills("quiet-hours", 6),
    link: { label: "IMDb", href: "https://imdb.com" },
  },
  {
    slug: "salt-and-iron",
    title: "Salt and Iron",
    year: 2025,
    categories: ["Documentaries", "Feature Films"],
    type: "Feature documentary",
    role: "Colorist",
    description:
      "Three generations of a mining family confront the closure of the pit that shaped their lives. Archive, drone and handheld footage unified into one tactile, earthy look.",
    stills: stills("salt-iron", 5),
    link: { label: "IMDb", href: "https://imdb.com" },
  },
  {
    slug: "glasshouse",
    title: "Glasshouse",
    year: 2025,
    categories: ["Short Films"],
    type: "Short film",
    role: "Colorist",
    description:
      "Two sisters spend a final summer in their late grandmother's greenhouse. Soft highlight roll-off and lush, filmic greens.",
    stills: stills("glasshouse"),
  },
  {
    slug: "neon-tide",
    title: "Neon Tide",
    year: 2025,
    categories: ["Music Videos"],
    type: "Music video",
    role: "Colorist",
    description:
      "A synth-pop odyssey through an empty city at 4am. Saturated magentas and cyan shadows pushed to the edge without breaking skin tones.",
    stills: stills("neon-tide"),
  },
  {
    slug: "northbound",
    title: "Northbound",
    year: 2026,
    categories: ["Feature Films"],
    type: "Feature film",
    role: "Colorist",
    description:
      "A road movie following an estranged father and son driving the length of Norway. The palette tracks the landscape from autumn ochres to arctic blues.",
    stills: stills("northbound", 6),
    link: { label: "IMDb", href: "https://imdb.com" },
  },
  {
    slug: "velo-summer-campaign",
    title: "Velo — Summer Campaign",
    year: 2025,
    categories: ["Commercial"],
    type: "Commercial",
    role: "Colorist",
    description:
      "National campaign for a cycling brand. Golden-hour warmth, crisp product colour and a consistent look across 30s, 15s and social cut-downs.",
    stills: stills("velo"),
  },
  {
    slug: "what-the-river-knows",
    title: "What the River Knows",
    year: 2024,
    categories: ["Documentaries"],
    type: "Documentary",
    role: "Colorist",
    description:
      "An intimate portrait of the last ferryman on a disappearing river. Naturalistic grade with gentle contrast and honest skin.",
    stills: stills("river-knows"),
  },
  {
    slug: "paper-crowns",
    title: "Paper Crowns",
    year: 2024,
    categories: ["Short Films"],
    type: "Short film",
    role: "Colorist",
    description:
      "A child's imaginary kingdom collides with her parents' divorce. Storybook pastels that drain away as reality creeps in.",
    stills: stills("paper-crowns"),
  },
  {
    slug: "afterglow",
    title: "Afterglow",
    year: 2024,
    categories: ["Music Videos", "Short Films"],
    type: "Music video",
    role: "Colorist",
    description:
      "Shot on 16mm and finished digitally. Grain management, halation and print-film emulation for an analog, dreamlike feel.",
    stills: stills("afterglow"),
  },
  {
    slug: "harbour-lights-s1e1",
    title: "Harbour Lights (Season 1, Episode 1)",
    year: 2025,
    categories: ["Television"],
    type: "Television series",
    role: "Lead colorist",
    description:
      "Pilot episode of a Nordic crime drama. Developed the show LUT and look bible used across all six episodes.",
    stills: stills("harbour-1"),
  },
  {
    slug: "harbour-lights-s1e2",
    title: "Harbour Lights (Season 1, Episode 2)",
    year: 2025,
    categories: ["Television"],
    type: "Television series",
    role: "Lead colorist",
    description:
      "The investigation moves inland. Muted greens and overcast skies keep the series' signature desaturated tone.",
    stills: stills("harbour-2"),
  },
  {
    slug: "harbour-lights-s1e3",
    title: "Harbour Lights (Season 1, Episode 3)",
    year: 2025,
    categories: ["Television"],
    type: "Television series",
    role: "Lead colorist",
    description:
      "A storm episode shot largely at night, balancing practical lights against deep, readable shadows.",
    stills: stills("harbour-3"),
  },
  {
    slug: "atlas-electric",
    title: "Atlas — Electric",
    year: 2026,
    categories: ["Commercial"],
    type: "Commercial",
    role: "Colorist",
    description:
      "Launch spot for an electric SUV. Sleek, cool metallics with clean neutral whites for a premium automotive look.",
    stills: stills("atlas"),
  },
  {
    slug: "the-weight-of-snow",
    title: "The Weight of Snow",
    year: 2023,
    categories: ["Feature Films"],
    type: "Feature film",
    role: "Colorist",
    description:
      "A period drama set in a remote mountain village in 1947. Rich candlelit interiors set against high-key winter exteriors.",
    stills: stills("weight-snow", 6),
    link: { label: "IMDb", href: "https://imdb.com" },
  },
  {
    slug: "small-rooms",
    title: "Small Rooms",
    year: 2023,
    categories: ["Short Films"],
    type: "Short film",
    role: "Colorist",
    description:
      "A single-location chamber piece about a couple waiting for news. Subtle shifts in warmth mark the passing hours.",
    stills: stills("small-rooms"),
  },
  {
    slug: "home-ground",
    title: "Home Ground",
    year: 2023,
    categories: ["Documentaries", "Short Films"],
    type: "Short documentary",
    role: "Colorist",
    description:
      "A women's football team in a small industrial town fights to keep their pitch. Punchy, energetic grade for match footage.",
    stills: stills("home-ground"),
  },
  {
    slug: "nova-fragrance",
    title: "Nova — Fragrance",
    year: 2024,
    categories: ["Commercial"],
    type: "Commercial",
    role: "Colorist",
    description:
      "Beauty film for a fragrance launch. Luminous skin, velvet blacks and precise beauty work on close-ups.",
    stills: stills("nova"),
  },
  {
    slug: "static-hearts",
    title: "Static Hearts",
    year: 2022,
    categories: ["Music Videos"],
    type: "Music video",
    role: "Colorist",
    description:
      "Lo-fi VHS-inspired look for an indie rock single, built from scratch with custom degradation nodes.",
    stills: stills("static-hearts"),
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
