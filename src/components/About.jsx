import { GithubIcon, LinkedinIcon } from "./Icons";
import SectionHeader from "./SectionHeader";
import { stats, certs, social } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

export default function About() {
  const [ref, visible] = useInView();

  return (
    <section id="about" className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader tag="// 01" title="About" accent="Me" />

        <div
          className={`grid md:grid-cols-2 gap-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Left */}
          <div className="space-y-8">
            {/* Shield avatar */}
            <div
              className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden flex items-center justify-center float-anim box-glow"
              style={{ background: "var(--bg2)", border: "1px solid rgba(0,255,136,0.2)" }}
            >
              <span className="text-8xl select-none">🛡</span>
              <div className="scan-line" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ num, label }) => (
                <div
                  key={label}
                  className="rounded-xl p-4 text-center transition-all duration-200 hover:scale-105"
                  style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
                >
                  <div className="text-2xl font-bold gradient-text">{num}</div>
                  <div className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6 flex flex-col justify-center">
            <div className="space-y-4 text-sm leading-7" style={{ color: "var(--text)" }}>
              <p>
                I'm a cybersecurity professional specializing in{" "}
                <span style={{ color: "var(--green)" }}>offensive security</span> and{" "}
                <span style={{ color: "var(--green)" }}>red team operations</span>. I focus exclusively on adversary simulation, attack path exploitation, and exposing real-world weaknesses before the bad guys do.
              </p>
              <p>
                From <span style={{ color: "var(--cyan)" }}>network penetration testing</span> and{" "}
                <span style={{ color: "var(--cyan)" }}>social engineering</span> to building custom offensive tools, I approach every engagement with an attacker's mindset and a professional's discipline.
              </p>
              <p>
                Beyond the field, I'm a <span style={{ color: "var(--green)" }}>cybersecurity instructor</span> — breaking down complex offensive concepts and equipping the next generation of security professionals with practical, hands-on skills.
              </p>
            </div>

            {/* Certs */}
            <div className="flex flex-wrap gap-3">
              {certs.map(({ icon, name }) => (
                <div
                  key={name}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium"
                  style={{ background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)" }}
                >
                  <span>{icon}</span>
                  <span>{name}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <a
                href={social.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
                style={{ background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text)" }}
              >
                <GithubIcon size={16} /> GitHub
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 hover:scale-105"
                style={{ background: "rgba(0,119,181,0.15)", border: "1px solid rgba(0,119,181,0.3)", color: "#0077b5" }}
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
