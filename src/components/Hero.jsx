import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const badges = ["Penetration Testing","Threat Intelligence","Malware Analysis","Red Team","OSINT","Forensics","Bug Bounty","Exploit Dev","Instructor"];

const lines = [
  { prompt: "root@kali:~$", cmd: "whoami", delay: 300 },
  { output: "John Abasiono", delay: 900 },
  { prompt: "root@kali:~$", cmd: "cat role.txt", delay: 1500 },
  { output: "Cybersecurity Analyst & Penetration Tester", delay: 2100 },
  { prompt: "root@kali:~$", cmd: "cat mission.txt", delay: 2700 },
  { output: '"Securing systems. Hunting threats. Breaking defenses to build better ones."', delay: 3300 },
];

export default function Hero() {
  const [shown, setShown] = useState([]);

  useEffect(() => {
    lines.forEach((line, i) => {
      setTimeout(() => setShown(prev => [...prev, i]), line.delay);
    });
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 z-10">
      <div className="w-full max-w-3xl fade-up">
        {/* Terminal window */}
        <div
          className="rounded-xl overflow-hidden box-glow mb-8"
          style={{ border: "1px solid rgba(0,255,136,0.2)", background: "var(--bg2)" }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ background: "var(--bg3)", borderBottom: "1px solid rgba(0,255,136,0.1)" }}
          >
            <span className="w-3 h-3 rounded-full terminal-dot-red" style={{ background: "#ff5f57" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
            <span className="ml-3 text-xs" style={{ color: "var(--text-dim)" }}>bash — ~/portfolio</span>
          </div>

          {/* Terminal body */}
          <div className="p-6 font-mono text-sm space-y-1 min-h-[220px]">
            {lines.map((line, i) =>
              shown.includes(i) ? (
                <p key={i} className="leading-7">
                  {line.prompt ? (
                    <>
                      <span style={{ color: "var(--green)" }}>{line.prompt}</span>
                      {" "}
                      <span style={{ color: "var(--cyan)" }}>{line.cmd}</span>
                    </>
                  ) : (
                    <span style={{ color: i === 1 ? "#fff" : "var(--text)" }}>{line.output}</span>
                  )}
                </p>
              ) : null
            )}
            {shown.length >= lines.length && (
              <p className="leading-7">
                <span style={{ color: "var(--green)" }}>root@kali:~$</span>
                {" "}
                <span className="cursor-blink" style={{ color: "var(--green)" }}>_</span>
              </p>
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {badges.map((b) => (
            <span
              key={b}
              className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 hover:scale-105"
              style={{
                border: "1px solid rgba(0,255,136,0.3)",
                background: "rgba(0,255,136,0.05)",
                color: "var(--green)",
              }}
            >
              {b}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ background: "var(--green)", color: "var(--bg)" }}
          >
            View Projects
          </button>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-105"
            style={{ border: "1px solid var(--green)", color: "var(--green)", background: "transparent" }}
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs" style={{ color: "var(--text-dim)" }}>scroll down</span>
        <ChevronDown size={18} style={{ color: "var(--green)" }} />
      </div>
    </section>
  );
}
