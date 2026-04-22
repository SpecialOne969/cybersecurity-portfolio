import SectionHeader from "./SectionHeader";
import { skills } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

export default function Skills() {
  const [ref, visible] = useInView();

  return (
    <section id="skills" className="relative z-10 py-24 px-6" style={{ background: "rgba(13,17,23,0.6)" }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader tag="// 02" title="Technical" accent="Arsenal" />

        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {skills.map(({ icon, title, items }) => (
            <div
              key={title}
              className="rounded-xl p-6 group transition-all duration-300 hover:scale-[1.02]"
              style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(0,255,136,0.4)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{icon}</span>
                <h3 className="font-semibold text-sm" style={{ color: "var(--green)" }}>{title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md text-xs transition-colors duration-200 hover:text-[var(--green)]"
                    style={{ background: "var(--bg3)", color: "var(--text-dim)", border: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
