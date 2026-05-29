"use client";

import { useEffect, useState } from "react";

interface BarChartProps {
  data: { label: string; value: number; color: string }[];
  title?: string;
}

export default function AnimatedBarChart({ data, title }: BarChartProps) {
  const [animated, setAnimated] = useState(false);
  const max = Math.max(...data.map((d) => d.value));

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full">
      {title && (
        <h4 className="text-sm font-medium text-slate-400 mb-4">{title}</h4>
      )}
      <div className="flex items-end justify-between gap-3 h-40">
        {data.map((item, i) => (
          <div key={item.label} className="flex flex-col items-center flex-1 gap-2">
            <span className="text-xs font-mono text-slate-500">{item.value}</span>
            <div className="w-full relative flex items-end justify-center h-28">
              <div
                className="w-full max-w-[48px] rounded-t-lg transition-all duration-700 ease-out"
                style={{
                  height: animated ? `${(item.value / max) * 100}%` : "0%",
                  backgroundColor: item.color,
                  boxShadow: animated ? `0 0 12px ${item.color}66` : "none",
                  transitionDelay: `${i * 100}ms`,
                }}
              />
            </div>
            <span className="text-xs text-slate-500 text-center truncate w-full">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
