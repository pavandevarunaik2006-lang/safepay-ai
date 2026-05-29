type RiskLevel = "low" | "medium" | "high" | "critical";

interface RiskBadgeProps {
  level: RiskLevel;
  size?: "sm" | "md" | "lg";
}

const config: Record<
  RiskLevel,
  { label: string; bg: string; text: string; dot: string; ring: string }
> = {
  low: {
    label: "Low Risk",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
    ring: "ring-emerald-500/30",
  },
  medium: {
    label: "Medium Risk",
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    dot: "bg-amber-400",
    ring: "ring-amber-500/30",
  },
  high: {
    label: "High Risk",
    bg: "bg-orange-500/10",
    text: "text-orange-400",
    dot: "bg-orange-400",
    ring: "ring-orange-500/30",
  },
  critical: {
    label: "Critical",
    bg: "bg-red-500/10",
    text: "text-red-400",
    dot: "bg-red-400 animate-pulse",
    ring: "ring-red-500/30",
  },
};

const sizes = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-base",
};

export default function RiskBadge({ level, size = "md" }: RiskBadgeProps) {
  const c = config[level];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full font-medium ring-1 ${c.bg} ${c.text} ${c.ring} ${sizes[size]}`}
    >
      <span className={`h-2 w-2 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

export type { RiskLevel };
