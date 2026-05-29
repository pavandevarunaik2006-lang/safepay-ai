"use client";

import { useEffect, useState } from "react";

interface LineChartProps {
  data: number[];
  labels: string[];
  color?: string;
}

export default function AnimatedLineChart({
  data,
  labels,
  color = "#00d4ff",
}: LineChartProps) {
  const [progress, setProgress] = useState(0);
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const width = 400;
  const height = 120;
  const padding = 10;

  const points = data.map((val, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(" L ")}`;
  const areaD = `${pathD} L ${width - padding},${height - padding} L ${padding},${height - padding} Z`;

  useEffect(() => {
    const timer = setTimeout(() => setProgress(1), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={areaD}
          fill="url(#lineGradient)"
          opacity={progress}
          style={{ transition: "opacity 1s ease" }}
        />
        <path
          d={pathD}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="600"
          strokeDashoffset={600 - 600 * progress}
          style={{ transition: "stroke-dashoffset 1.5s ease" }}
          filter={`drop-shadow(0 0 4px ${color})`}
        />
        {data.map((val, i) => {
          const x = padding + (i / (data.length - 1)) * (width - padding * 2);
          const y =
            height - padding - ((val - min) / range) * (height - padding * 2);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill={color}
              opacity={progress}
              style={{ transition: `opacity 0.5s ease ${i * 0.1}s` }}
            />
          );
        })}
      </svg>
      <div className="flex justify-between mt-2 px-1">
        {labels.map((label) => (
          <span key={label} className="text-[10px] text-slate-600">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
