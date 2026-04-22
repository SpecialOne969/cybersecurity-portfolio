import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { social } from "../data/portfolio";

export default function Footer() {
  return (
    <footer
      className="relative z-10 py-10 px-6 text-center"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-2xl mx-auto space-y-4">
        <div className="font-bold text-lg" style={{ color: "var(--green)" }}>
          <span style={{ color: "var(--text-dim)" }}>[</span>
          J.ABASIONO
          <span style={{ color: "var(--text-dim)" }}>]</span>
        </div>

        <p className="text-xs italic" style={{ color: "var(--text-dim)" }}>
          "The quieter you become, the more you can hear."
        </p>

        <div className="flex items-center justify-center gap-6">
          <a href={social.github} target="_blank" rel="noreferrer"
            className="transition-colors hover:text-[var(--green)]"
            style={{ color: "var(--text-dim)" }}>
            <GithubIcon size={18} />
          </a>
          <a href={social.linkedin} target="_blank" rel="noreferrer"
            className="transition-colors hover:text-[#0a66c2]"
            style={{ color: "var(--text-dim)" }}>
            <LinkedinIcon size={18} />
          </a>
          <a href={`mailto:${social.email}`}
            className="transition-colors hover:text-[var(--green)]"
            style={{ color: "var(--text-dim)" }}>
            <Mail size={18} />
          </a>
        </div>

        <p className="text-xs" style={{ color: "var(--text-dim)" }}>
          © 2026 John Abasiono — Built with React & passion
        </p>
      </div>
    </footer>
  );
}
