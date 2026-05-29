"use client";

import { useEffect, useState } from "react";
import GlowCard from "../ui/GlowCard";
import RiskBadge, { RiskLevel } from "../ui/RiskBadge";
import AnimatedBarChart from "../ui/AnimatedBarChart";
import AnimatedLineChart from "../ui/AnimatedLineChart";
import SectionHeader from "../ui/SectionHeader";

interface FraudAlert {
  id: number;
  type: string;
  location: string;
  amount: string;
  risk: RiskLevel;
  time: string;
}

const alertTemplates = [
  { type: "Phishing Attempt", location: "New York, US", amount: "$2,450", risk: "high" as RiskLevel },
  { type: "Card Skimming", location: "London, UK", amount: "$890", risk: "medium" as RiskLevel },
  { type: "Account Takeover", location: "Tokyo, JP", amount: "$15,200", risk: "critical" as RiskLevel },
  { type: "Wire Fraud", location: "Berlin, DE", amount: "$8,750", risk: "high" as RiskLevel },
  { type: "Identity Theft", location: "Sydney, AU", amount: "$3,100", risk: "medium" as RiskLevel },
  { type: "Crypto Scam", location: "Toronto, CA", amount: "$22,000", risk: "critical" as RiskLevel },
  { type: "SIM Swap Attack", location: "Singapore, SG", amount: "$5,600", risk: "high" as RiskLevel },
  { type: "Business Email Compromise", location: "Paris, FR", amount: "$45,000", risk: "critical" as RiskLevel },
];

const threatData = [
  { label: "Phishing", value: 342, color: "#00d4ff" },
  { label: "Malware", value: 218, color: "#6366f1" },
  { label: "Fraud", value: 189, color: "#22d3ee" },
  { label: "DDoS", value: 97, color: "#818cf8" },
  { label: "Ransom", value: 64, color: "#a78bfa" },
];

const trendData = [42, 58, 45, 72, 65, 88, 76, 94, 82, 105, 98, 112];
const trendLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function FraudMonitoring() {
  const [alerts, setAlerts] = useState<FraudAlert[]>([]);
  const [stats, setStats] = useState({ blocked: 12847, active: 23, resolved: 891 });

  useEffect(() => {
    const initial = alertTemplates.slice(0, 4).map((a, i) => ({
      ...a,
      id: i,
      time: `${Math.floor(Math.random() * 5) + 1}m ago`,
    }));
    setAlerts(initial);

    const interval = setInterval(() => {
      const template = alertTemplates[Math.floor(Math.random() * alertTemplates.length)];
      const newAlert: FraudAlert = {
        ...template,
        id: Date.now(),
        time: "Just now",
      };
      setAlerts((prev) => [newAlert, ...prev.slice(0, 7)]);
      setStats((prev) => ({
        blocked: prev.blocked + 1,
        active: Math.floor(Math.random() * 15) + 15,
        resolved: prev.resolved + (Math.random() > 0.7 ? 1 : 0),
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="monitoring" className="py-24 relative bg-slate-950/50">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Live Feed"
          title="Fraud Monitoring Dashboard"
          description="Real-time threat intelligence with live fraud alerts, attack trends, and global security metrics."
        />

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: "Threats Blocked Today", value: stats.blocked.toLocaleString(), icon: "🛡️", color: "cyan" },
            { label: "Active Threats", value: stats.active.toString(), icon: "⚡", color: "orange" },
            { label: "Cases Resolved", value: stats.resolved.toLocaleString(), icon: "✅", color: "emerald" },
          ].map((stat) => (
            <GlowCard key={stat.label} className="text-center group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{stat.icon}</div>
              <div
                className="text-3xl font-bold gradient-text mb-1"
                style={{ fontFamily: "var(--font-orbitron)" }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-slate-500">{stat.label}</div>
            </GlowCard>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <GlowCard className="lg:col-span-2" glow="blue">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400" />
                </span>
                Live Fraud Alerts
              </h3>
              <span className="text-xs text-slate-500 font-mono">Auto-refreshing</span>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {alerts.map((alert, i) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-cyan-500/20 transition-all animate-alert-slide"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-white text-sm truncate">{alert.type}</p>
                      <p className="text-xs text-slate-500">{alert.location} · {alert.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <RiskBadge level={alert.risk} size="sm" />
                    <span className="text-xs text-slate-600 font-mono whitespace-nowrap">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlowCard>

          <div className="space-y-6">
            <GlowCard glow="purple">
              <AnimatedBarChart data={threatData} title="Threat Categories (24h)" />
            </GlowCard>
            <GlowCard glow="cyan">
              <h4 className="text-sm font-medium text-slate-400 mb-4">Attack Trend (2025)</h4>
              <AnimatedLineChart data={trendData} labels={trendLabels} />
            </GlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
