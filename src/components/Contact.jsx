import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import SectionHeader from "./SectionHeader";
import { social } from "../data/portfolio";
import { useInView } from "../hooks/useInView";

const channels = [
  {
    icon: <Mail size={22} />,
    label: "Email",
    value: "cyrilabasiono@gmail.com",
    href: `mailto:${social.email}`,
    color: "rgba(0,255,136,0.15)",
    borderColor: "rgba(0,255,136,0.3)",
    textColor: "var(--green)",
  },
  {
    icon: <GithubIcon size={22} />,
    label: "GitHub",
    value: "github.com/specialone969",
    href: social.github,
    color: "rgba(255,255,255,0.05)",
    borderColor: "rgba(255,255,255,0.1)",
    textColor: "#e6edf3",
  },
  {
    icon: <LinkedinIcon size={22} />,
    label: "LinkedIn",
    value: "linkedin.com/in/abasionojohn",
    href: social.linkedin,
    color: "rgba(0,119,181,0.12)",
    borderColor: "rgba(0,119,181,0.3)",
    textColor: "#0a66c2",
  },
];

export default function Contact() {
  const [ref, visible] = useInView();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    const mailto = `mailto:${social.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
    window.location.href = mailto;
    setStatus("Opening your email client...");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <section id="contact" className="relative z-10 py-24 px-6" style={{ background: "rgba(13,17,23,0.6)" }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <SectionHeader tag="// 04" title="Get In" accent="Touch" />

        <div
          className={`grid md:grid-cols-2 gap-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Left: info */}
          <div className="space-y-8">
            <div
              className="rounded-xl p-5 font-mono text-sm"
              style={{ background: "var(--bg2)", border: "1px solid var(--border)" }}
            >
              <p className="mb-3">
                <span style={{ color: "var(--green)" }}>root@kali:~$</span>
                {" "}
                <span style={{ color: "var(--cyan)" }}>cat contact.txt</span>
              </p>
              <p style={{ color: "var(--text)" }}>
                Open to freelance red team engagements, security consulting, collaboration on open-source tools, and full-time red team roles. Also available for cybersecurity instruction and training.
              </p>
            </div>

            <div className="space-y-4">
              {channels.map(({ icon, label, value, href, color, borderColor, textColor }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noreferrer"
                  className="flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] group"
                  style={{ background: color, border: `1px solid ${borderColor}` }}
                >
                  <div style={{ color: textColor }}>{icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs mb-0.5" style={{ color: "var(--text-dim)" }}>{label}</div>
                    <div className="text-sm font-medium truncate" style={{ color: textColor }}>{value}</div>
                  </div>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: textColor }}>→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ border: "1px solid var(--border)", background: "var(--bg2)" }}
          >
            <div
              className="flex items-center gap-2 px-5 py-3"
              style={{ background: "var(--bg3)", borderBottom: "1px solid var(--border)" }}
            >
              <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
              <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
              <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
              <span className="ml-2 text-xs" style={{ color: "var(--text-dim)" }}>send_message.sh</span>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {[
                { name: "name",    label: "name",    type: "text",  ph: "your_name" },
                { name: "email",   label: "email",   type: "email", ph: "your@email.com" },
                { name: "subject", label: "subject", type: "text",  ph: "engagement_topic" },
              ].map(({ name, label, type, ph }) => (
                <div key={name}>
                  <label className="block text-xs mb-1.5 font-mono" style={{ color: "var(--text-dim)" }}>
                    <span style={{ color: "var(--green)" }}>$</span> {label}
                  </label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={ph}
                    required
                    className="form-input w-full px-4 py-2.5 rounded-lg text-sm font-mono transition-all duration-200"
                    style={{
                      background: "var(--bg3)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "var(--text)",
                    }}
                  />
                </div>
              ))}

              <div>
                <label className="block text-xs mb-1.5 font-mono" style={{ color: "var(--text-dim)" }}>
                  <span style={{ color: "var(--green)" }}>$</span> message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project or inquiry..."
                  required
                  rows={4}
                  className="form-textarea w-full px-4 py-2.5 rounded-lg text-sm font-mono transition-all duration-200 resize-none"
                  style={{
                    background: "var(--bg3)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "var(--text)",
                  }}
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:scale-[1.02] hover:opacity-90"
                style={{ background: "var(--green)", color: "var(--bg)" }}
              >
                <Send size={15} />
                ./send_message.sh
              </button>

              {status && (
                <p className="text-xs text-center" style={{ color: "var(--green)" }}>{status}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
