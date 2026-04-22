export default function SectionHeader({ tag, title, accent }) {
  return (
    <div className="mb-12 text-center">
      <span className="text-xs font-mono mb-2 block" style={{ color: "var(--text-dim)" }}>{tag}</span>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        {title}{" "}
        <span className="gradient-text">{accent}</span>
      </h2>
      <div
        className="w-20 h-px mx-auto"
        style={{ background: "linear-gradient(90deg,transparent,var(--green),transparent)" }}
      />
    </div>
  );
}
