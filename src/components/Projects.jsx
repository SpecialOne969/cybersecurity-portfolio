import { useState } from "react";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

const filters = ["all","advanced","intermediate"];

export default function Projects() {
  const [active, setActive] = useState("all");
  const [ref, visible] = useInView();

  const filtered = active === "all" ? projects : projects.filter(p => p.level === active);

  return (
    <section id="projects" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader tag="// 03" title="Security" accent="Projects" />

        {/* Filter */}
        <div className="flex gap-3 justify-center mb-10 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all duration-200 hover:scale-105"
              style={
                active === f
                  ? { background: "var(--green)", color: "var(--bg)" }
                  : { background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--text-dim)" }
              }
            >
              {f === "all" ? "All Projects" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
