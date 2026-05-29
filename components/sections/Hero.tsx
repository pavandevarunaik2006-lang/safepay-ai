"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute inset-0 bg-grid" />

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] animate-float"
        style={{ animationDelay: "3s" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-8 animate-slide-up">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <span className="text-sm text-cyan-400 font-medium">
            AI-Powered Threat Protection — Live
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight mb-6 animate-slide-up"
          style={{ fontFamily: "var(--font-orbitron)", animationDelay: "0.1s" }}
        >
          Secure Every Payment
          <br />
          <span className="gradient-text">With SafePay AI</span>
        </h1>

        <p
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 leading-relaxed mb-10 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          Detect phishing URLs, analyze suspicious transactions, and monitor fraud
          in real-time — all powered by advanced AI cybersecurity intelligence.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <a
            href="#phishing"
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-lg hover:shadow-[0_0_40px_rgba(0,212,255,0.4)] transition-all hover:scale-105 flex items-center gap-2"
          >
            Start Scanning
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#monitoring"
            className="px-8 py-4 rounded-xl border border-slate-700 text-slate-300 font-semibold text-lg hover:border-cyan-500/50 hover:text-white hover:bg-cyan-500/5 transition-all"
          >
            View Dashboard
          </a>
        </div>

        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { value: "99.7%", label: "Detection Rate" },
            { value: "< 2s", label: "Scan Speed" },
            { value: "50K+", label: "Threats Blocked" },
            { value: "24/7", label: "Live Monitoring" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glow-card rounded-xl p-4 text-center hover:border-cyan-500/30"
            >
              <div
                className="text-2xl sm:text-3xl font-bold gradient-text mb-1"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
