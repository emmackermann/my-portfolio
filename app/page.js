```javascript
"use client";

import { useEffect, useState } from "react";

export default function PortfolioWebsite() {
  const works = [
    {
      title: "Fragments of Silence",
      year: "2026",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
      description:
        "A visual study about atmosphere, movement and human emotion.",
    },
    {
      title: "Noir Motion",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
      description: "Cinematic fashion-inspired motion experiment.",
    },
    {
      title: "Obsidian",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d8?q=80&w=1600&auto=format&fit=crop",
      description: "Dark automotive visual narrative.",
    },
  ];

  const [route, setRoute] = useState("");

  useEffect(() => {
    const updateRoute = () =>
      setRoute(window.location.hash.replace("#", "") || "home");

    updateRoute();

    window.addEventListener("hashchange", updateRoute);

    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  const go = (path) => {
    window.location.hash = path;
  };

  const ProjectDetail = ({ project }) => (
    <div className="min-h-screen bg-black text-white px-8 md:px-16 py-24 font-sans font-bold">
      <button
        onClick={() => go("home")}
        className="mb-16 text-white/60 hover:text-white transition"
      >
        ← Back
      </button>

      <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
        {project.title}
      </h1>

      <p className="text-white/60 mb-12 max-w-2xl font-normal">
        {project.description}
      </p>

      <div className="space-y-8">
        <img
          src={project.image}
          className="w-full aspect-video object-cover rounded-2xl"
        />

        <img
          src={project.image}
          className="w-full aspect-video object-cover rounded-2xl"
        />
      </div>

      <div className="mt-16 aspect-video">
        <iframe
          className="w-full h-full rounded-2xl"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          allowFullScreen
        />
      </div>
    </div>
  );

  const Home = () => (
    <div className="min-h-screen bg-black text-white font-sans font-bold">
      <header className="fixed top-0 left-0 right-0 flex justify-between px-10 py-6 bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
        <h1 className="tracking-[0.3em] uppercase text-sm">
          YOUR NAME
        </h1>

        <nav className="flex gap-8 text-sm text-white/60">
          <button onClick={() => go("home")}>Work</button>
          <button onClick={() => go("showreel")}>Showreel</button>
          <button onClick={() => go("contact")}>Contact</button>
        </nav>
      </header>

      <section className="pt-40 px-10">
        <h2 className="text-6xl md:text-8xl leading-[0.9] tracking-tight">
          Selected
          <br />
          Works
        </h2>

        <p className="text-white/60 max-w-xl mt-8 font-normal">
          Cinematic director portfolio focused on emotion,
          space and light.
        </p>
      </section>

      <section className="px-10 py-24 grid md:grid-cols-2 gap-10">
        {works.map((w, i) => (
          <div
            key={i}
            className="cursor-pointer"
            onClick={() => go("work:" + w.title)}
          >
            <img
              src={w.image}
              className="w-full aspect-video object-cover rounded-2xl"
            />

            <div className="mt-4 flex justify-between text-white/60">
              <span>{w.title}</span>
              <span>{w.year}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );

  const Showreel = () => (
    <div className="min-h-screen bg-black text-white px-10 py-24 font-sans font-bold">
      <button onClick={() => go("home")} className="mb-10 text-white/60">
        ← Back
      </button>

      <h1 className="text-5xl mb-10">Showreel</h1>

      <div className="aspect-video">
        <video controls className="w-full h-full rounded-2xl">
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" />
        </video>
      </div>
    </div>
  );

  const Contact = () => (
    <div className="min-h-screen bg-black text-white px-10 py-24 font-sans font-bold">
      <button onClick={() => go("home")} className="mb-10 text-white/60">
        ← Back
      </button>

      <h1 className="text-5xl mb-10">Contact</h1>

      <div className="text-white/60 space-y-4 font-normal">
        <p>hello@yourname.com</p>
        <p>Instagram</p>
        <p>LinkedIn</p>
        <p>Vimeo</p>
      </div>
    </div>
  );

  const [current, param] = route.split(":");

 const safeParam = param ? decodeURIComponent(param) : "";

const project = works.find(
  (w) => w.title === safeParam
);

  if (current === "work" && project)
    return <ProjectDetail project={project} />;

  if (current === "showreel")
    return <Showreel />;

  if (current === "contact")
    return <Contact />;

  return <Home />;
}
```

