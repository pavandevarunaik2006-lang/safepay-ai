"use client";

import { useState } from "react";
import GlowCard from "../ui/GlowCard";
import RiskBadge from "../ui/RiskBadge";
import SectionHeader from "../ui/SectionHeader";
import {
  calculateThreatScore,
  type ThreatAnalysis,
} from "@/lib/urlAnalysis";

export default function PhishingDetector() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<ThreatAnalysis | null>(null);

  const handleScan = () => {
    const trimmedUrl = url.trim();
    if (!trimmedUrl) return;

    // Clear stale results and run analysis on trimmed input so parsing
    // never sees leading spaces that previously produced "%20https" hostnames.
    const analysis = calculateThreatScore(trimmedUrl);
    setResult(analysis);
  };

  const progressBarClass =
    result && !result.isValid
      ? "bg-gradient-to-r from-red-500 to-orange-500"
      : result && result.score >= 61
        ? "bg-gradient-to-r from-red-500 to-orange-500"
        : result && result.score >= 31
          ? "bg-gradient-to-r from-amber-500 to-yellow-500"
          : "bg-gradient-to-r from-emerald-500 to-cyan-500";

  return (
    <section id="phishing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="URL Scanner"
          title="Phishing URL Detector"
          description="Paste any suspicious link and let our AI analyze domain patterns, SSL certificates, and known threat databases instantly."
        />

        <GlowCard className="max-w-4xl mx-auto" glow="cyan">
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleScan()}
                placeholder="https://suspicious-link.example.com/login"
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
              />
            </div>
            <button
              onClick={handleScan}
              disabled={!url.trim()}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold hover:shadow-[0_0_25px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 min-w-[140px]"
            >
              Analyze URL
            </button>
          </div>

          {result && (
            <div className="animate-slide-up space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                <div>
                  <p className="text-xs text-slate-500 mb-1">
                    {result.isValid ? "Analyzed Domain" : "Input"}
                  </p>
                  <p className="font-mono text-cyan-400 break-all">
                    {result.isValid ? result.domain : url.trim() || "—"}
                  </p>
                </div>
                <RiskBadge level={result.risk} size="lg" />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Threat Score</span>
                  <span className="font-mono text-white">{result.score}/100</span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${progressBarClass}`}
                    style={{ width: `${result.score}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {result.score <= 30 && "0–30: Low risk"}
                  {result.score > 30 && result.score <= 60 && "31–60: Medium risk"}
                  {result.score > 60 && "61–100: High risk"}
                </p>
              </div>

              {!result.isValid && result.error && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/5 border border-red-500/10">
                  <svg className="w-5 h-5 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span className="text-sm text-red-300">{result.error}</span>
                </div>
              )}

              {result.isValid && result.flags.length > 0 ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-400">Detected Threats</p>
                  {result.flags.map((flag) => (
                    <div
                      key={flag}
                      className="flex items-center gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10"
                    >
                      <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="text-sm text-red-300">{flag}</span>
                    </div>
                  ))}
                </div>
              ) : result.isValid ? (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.102-1.382 9-6.082 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span className="text-sm text-emerald-300">
                    No heuristic threats detected — URL appears safe
                  </span>
                </div>
              ) : null}
            </div>
          )}
        </GlowCard>
      </div>
    </section>
  );
}
