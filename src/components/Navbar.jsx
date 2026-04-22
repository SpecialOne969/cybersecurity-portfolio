import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = ["home","about","skills","projects","contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = links.map(id => document.getElementById(id));
      const current = sections.findLast(s => s && s.getBoundingClientRect().top <= 120);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(8,11,15,0.95)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(0,255,136,0.1)" : "none",
          backdropFilter: scrolled ? "blur(10px)" : "none",
        }}
      >
        <div className="font-bold text-lg" style={{ color: "var(--green)" }}>
          <span style={{ color: "var(--text-dim)" }}>[</span>
          J.ABASIONO
          <span style={{ color: "var(--text-dim)" }}>]</span>
        </div>

        <ul className="hidden md:flex gap-8 text-sm">
          {links.map((id) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="relative transition-colors duration-200 hover:text-[var(--green)] group"
                style={{ color: active === id ? "var(--green)" : "var(--text-dim)" }}
              >
                <span className="text-[var(--text-dim)]">~/</span>{id}
                <span
                  className="absolute -bottom-1 left-0 h-px bg-[var(--green)] transition-all duration-300"
                  style={{ width: active === id ? "100%" : "0" }}
                />
              </button>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-[var(--green)]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 text-xl"
          style={{ background: "rgba(8,11,15,0.97)", animation: "slideDown 0.2s ease" }}
        >
          {links.map((id) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="transition-colors duration-200 hover:text-[var(--green)]"
              style={{ color: active === id ? "var(--green)" : "var(--text)" }}
            >
              <span style={{ color: "var(--text-dim)" }}>~/</span>{id}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
