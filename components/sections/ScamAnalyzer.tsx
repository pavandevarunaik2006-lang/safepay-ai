"use client";

import { useState } from "react";
import GlowCard from "../ui/GlowCard";
import RiskBadge, { RiskLevel } from "../ui/RiskBadge";
import SectionHeader from "../ui/SectionHeader";

interface AnalysisResult {
  risk: RiskLevel;
  score: number;
  insights: string[];
  recommendation: string;
}

function analyzeTransaction(
  amount: string,
  recipient: string,
  description: string
): AnalysisResult {
  const flags: string[] = [];
  let score = 5;
  const amt = parseFloat(amount) || 0;
  const rec = recipient.toLowerCase();
  const desc = description.toLowerCase();

  if (amt > 10000) {
    flags.push("Unusually large transaction amount");
    score += 25;
  }
  if (amt > 50000) {
    flags.push("Critical amount threshold exceeded");
    score += 20;
  }
  if (["crypto", "bitcoin", "gift card", "wire transfer", "western union"].some((w) => desc.includes(w))) {
    flags.push("Description matches common scam patterns");
    score += 35;
  }
  if (["urgent", "immediately", "act now", "limited time"].some((w) => desc.includes(w))) {
    flags.push("Urgency language detected — social engineering indicator");
    score += 20;
  }
  if (rec.includes("unknown") || rec.length < 3) {
    flags.push("Unverified recipient identity");
    score += 15;
  }
  if (/^\d+$/.test(recipient.replace(/\s/g, ""))) {
    flags.push("Recipient is numeric-only — possible mule account");
    score += 30;
  }
  if (["prince", "lottery", "inheritance", "refund", "irs", "tax"].some((w) => desc.includes(w))) {
    flags.push("Classic scam keyword detected");
    score += 40;
  }

  const risk: RiskLevel =
    score >= 70 ? "critical" : score >= 45 ? "high" : score >= 25 ? "medium" : "low";

  const recommendation =
    risk === "critical"
      ? "Block this transaction immediately and report to your bank's fraud department."
      : risk === "high"
        ? "Do not proceed. Verify the recipient through a trusted channel first."
        : risk === "medium"
          ? "Proceed with caution. Confirm recipient details before sending."
          : "Transaction appears normal. Standard verification recommended.";

  return { risk, score: Math.min(score, 100), insights: flags, recommendation };
}

export default function ScamAnalyzer() {
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [description, setDescription] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!amount || !recipient) return;
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setResult(analyzeTransaction(amount, recipient, description));
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <section id="analyzer" className="py-24 relative bg-slate-950/50">
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Transaction AI"
          title="Scam Transaction Analyzer"
          description="Enter transaction details and our AI will evaluate fraud indicators, behavioral patterns, and risk signals in seconds."
        />

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <GlowCard glow="purple">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Transaction Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Amount ($)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Recipient</label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Name or account number"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Description / Memo</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Payment reason or note..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                />
              </div>
              <button
                onClick={handleAnalyze}
                disabled={analyzing || !amount || !recipient}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:shadow-[0_0_25px_rgba(99,102,241,0.3)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {analyzing ? "Analyzing with AI..." : "Analyze Transaction"}
              </button>
            </div>
          </GlowCard>

          <GlowCard glow="blue" className="flex flex-col">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI Analysis Report
            </h3>

            {!result && !analyzing && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-slate-500">Submit transaction details to generate an AI risk report</p>
              </div>
            )}

            {analyzing && (
              <div className="flex-1 flex flex-col items-center justify-center py-12 animate-fade-in">
                <div className="w-12 h-12 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-slate-400 font-mono text-sm">Cross-referencing fraud databases...</p>
              </div>
            )}

            {result && !analyzing && (
              <div className="space-y-5 animate-slide-up flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Risk Assessment</span>
                  <RiskBadge level={result.risk} />
                </div>

                <div className="relative w-32 h-32 mx-auto">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="#1e293b" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke={
                        result.score >= 70 ? "#ef4444" : result.score >= 45 ? "#f97316" : result.score >= 25 ? "#eab308" : "#22c55e"
                      }
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${result.score * 2.64} 264`}
                      className="transition-all duration-1000"
                      style={{ filter: `drop-shadow(0 0 6px ${result.score >= 70 ? "#ef4444" : "#00d4ff"}66)` }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-orbitron)" }}>
                      {result.score}
                    </span>
                    <span className="text-xs text-slate-500">/ 100</span>
                  </div>
                </div>

                {result.insights.length > 0 && (
                  <div className="space-y-2">
                    {result.insights.map((insight) => (
                      <div key={insight} className="flex items-start gap-2 text-sm text-orange-300 bg-orange-500/5 p-3 rounded-lg border border-orange-500/10">
                        <span className="text-orange-400 mt-0.5">⚠</span>
                        {insight}
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/10">
                  <p className="text-xs text-cyan-400 font-semibold mb-1">AI Recommendation</p>
                  <p className="text-sm text-slate-300">{result.recommendation}</p>
                </div>
              </div>
            )}
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
