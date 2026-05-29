interface SectionHeaderProps {
  badge?: string;
  title: string;
  description: string;
  id?: string;
}

export default function SectionHeader({
  badge,
  title,
  description,
  id,
}: SectionHeaderProps) {
  return (
    <div id={id} className="mb-12 text-center max-w-3xl mx-auto">
      {badge && (
        <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          {badge}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight"
        style={{ fontFamily: "var(--font-orbitron)" }}
      >
        {title}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed">{description}</p>
    </div>
  );
}
