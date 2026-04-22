import { GithubIcon } from "./Icons";

const levelColors = {
  advanced:     { bg: "rgba(255,68,68,0.15)",   border: "rgba(255,68,68,0.4)",   text: "#ff4444" },
  intermediate: { bg: "rgba(255,221,0,0.12)",   border: "rgba(255,221,0,0.4)",   text: "#ffdd00" },
};

export default function ProjectCard({ project }) {
  const { level, type, title, desc, highlights, tech, github } = project;
  const lc = levelColors[level];

  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1"
      style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,255,136,0.35)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,255,136,0.1)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "1px solid var(--border)", background: "var(--bg3)" }}
      >
        <div className="flex gap-2">
          <span
            className="px-2 py-0.5 rounded text-xs font-bold"
            style={{ background: lc.bg, border: `1px solid ${lc.border}`, color: lc.text }}
          >
            {level.toUpperCase()}
          </span>
          <span
            className="px-2 py-0.5 rounded text-xs"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)", color: "var(--cyan)" }}
          >
            {type}
          </span>
        </div>
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-200 hover:text-[var(--green)]"
          style={{ color: "var(--text-dim)" }}
        >
          <GithubIcon size={16} />
        </a>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 space-y-3">
        <h3 className="font-semibold text-base leading-snug" style={{ color: "#e6edf3" }}>{title}</h3>
        <p className="text-xs leading-6" style={{ color: "var(--text-dim)" }}>{desc}</p>
        <div className="flex flex-wrap gap-2">
          {highlights.map((h) => (
            <span key={h} className="text-xs" style={{ color: "var(--text)" }}>{h}</span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 flex flex-wrap gap-2" style={{ borderTop: "1px solid var(--border)" }}>
        {tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded-full text-xs font-mono"
            style={{ background: "var(--bg3)", color: "var(--green)", border: "1px solid rgba(0,255,136,0.2)" }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
