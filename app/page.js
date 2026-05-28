"use client";

import { useState } from "react";

export default function PortfolioWebsite() {
  const works = [
    {
      id: "fragments",
      title: "Fragments of Silence",
      year: "2026",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1600&auto=format&fit=crop",
      description:
        "A visual study about atmosphere, movement and human emotion.",
    },
    {
      id: "noir",
      title: "Noir Motion",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
      description: "Cinematic fashion-inspired motion experiment.",
    },
    {
      id: "obsidian",
      title: "Obsidian",
      year: "2025",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d8?q=80&w=1600&auto=format&fit=crop",
      description: "Dark automotive visual narrative.",
    },
  ];

  const [page, setPage] = useState("home");
  const [activeProject, setActiveProject] = useState(null);

  const openProject = (project) => {
    setActiveProject(project);
    setPage("project");
  };

  const Home = () => (
    <div className="min-h-screen bg-black text-white font-sans font-bold">
      <header className="fixed top-0 left-0 right-0 flex justify-between px-10 py-6 bg-black/70 backdrop-blur-md border-b border-white/10 z-50">
        <h1 className="tracking-[0.3em] uppercase text-sm">YOUR NAME</h1>

        <nav className="flex gap-8 text-sm text-white/60">
          <button onClick={() => setPage("home")}>Work</button>
          <button onClick={() => setPage("showreel")}>Showreel</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </nav>
      </header>

      <section className="pt-40 px-10">
        <h2 className="text-6xl md:text-8xl leading-[0.9] tracking-tight">
          Selected
          <br />
          Works
        </h2>

        <p className="text-white/60 max-w-xl mt-8 font-normal">
          Cinematic director portfolio focused on emotion, space and light.
        </p>
      </section>

      <section className="px-10 py-24 grid md:grid-cols-2 gap-10">
        {works.map((w) => (
          <div
            key={w.id}
            className="cursor-pointer"
            onClick={() => openProject(w)}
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

  const Project = () => (
    <div className="min-h-screen bg-black text-white px-8 md:px-16 py-24 font-sans font-bold">
      <button
        onClick={() => setPage("home")}
        className="mb-16 text-white/60 hover:text-white"
      >
        ← Back
      </button>

      <h1 className="text-5xl md:text-7xl mb-6 tracking-tight">
        {activeProject?.title}
      </h1>

      <p className="text-white/60 mb-12 max-w-2xl font-normal">
        {activeProject?.description}
      </p>

      <img
        src={activeProject?.image}
        className="w-full aspect-video object-cover rounded-2xl mb-8"
      />

      <img
        src={activeProject?.image}
        className="w-full aspect-video object-cover rounded-2xl"
      />
    </div>
  );

  const Showreel = () => (
    <div className="min-h-screen bg-black text-white px-10 py-24 font-sans font-bold">
      <button onClick={() => setPage("home")} className="mb-10 text-white/60">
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
      <button onClick={() => setPage("home")} className="mb-10 text-white/60">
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

  if (page === "project") return <Project />;
  if (page === "showreel") return <Showreel />;
  if (page === "contact") return <Contact />;

  return <Home />;
}

