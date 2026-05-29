import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glow?: "blue" | "purple" | "cyan" | "none";
}

const glowStyles = {
  blue: "hover:shadow-[0_0_30px_rgba(0,212,255,0.25)]",
  purple: "hover:shadow-[0_0_30px_rgba(99,102,241,0.25)]",
  cyan: "hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]",
  none: "",
};

export default function GlowCard({
  children,
  className = "",
  glow = "blue",
}: GlowCardProps) {
  return (
    <div
      className={`glow-card rounded-2xl p-6 ${glowStyles[glow]} ${className}`}
    >
      {children}
    </div>
  );
}
