import GlowCard from "../ui/GlowCard";
import SectionHeader from "../ui/SectionHeader";

const tips = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Verify Before You Click",
    description:
      "Never click links in unsolicited emails or texts. Hover over URLs to inspect the destination, or use SafePay AI's scanner before visiting.",
    color: "cyan",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Enable Multi-Factor Auth",
    description:
      "Use authenticator apps (not SMS) for 2FA on all financial accounts. This blocks 99% of automated account takeover attempts.",
    color: "indigo",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.102-1.382 9-6.082 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Monitor Account Activity",
    description:
      "Review bank and credit card statements weekly. Set up transaction alerts for any charge above your normal threshold.",
    color: "emerald",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
    title: "Never Share OTP Codes",
    description:
      "Banks and legitimate services will never ask for your one-time password. Anyone requesting it is attempting fraud.",
    color: "red",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Be Wary of Urgency",
    description:
      "Scammers create artificial urgency — 'act now or lose access.' Take time to verify independently through official channels.",
    color: "amber",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    title: "Use Strong Unique Passwords",
    description:
      "Deploy a password manager to generate 16+ character passwords. Never reuse passwords across different services.",
    color: "purple",
  },
];

const colorMap: Record<string, string> = {
  cyan: "text-cyan-400 bg-cyan-500/10 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.15)]",
  indigo: "text-indigo-400 bg-indigo-500/10 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]",
  emerald: "text-emerald-400 bg-emerald-500/10 group-hover:shadow-[0_0_20px_rgba(52,211,153,0.15)]",
  red: "text-red-400 bg-red-500/10 group-hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]",
  amber: "text-amber-400 bg-amber-500/10 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
  purple: "text-purple-400 bg-purple-500/10 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
};

export default function SecurityTips() {
  return (
    <section id="tips" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Awareness"
          title="Security Awareness Tips"
          description="Stay one step ahead of cybercriminals with these essential security practices recommended by our AI threat intelligence team."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tips.map((tip) => (
            <GlowCard
              key={tip.title}
              className="group cursor-default"
              glow="none"
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-shadow ${colorMap[tip.color]}`}
              >
                {tip.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                {tip.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{tip.description}</p>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
