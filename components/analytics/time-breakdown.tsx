"use client";

import React from "react";

interface ProgressRingProps {
  percentage: number;
  colorClass: string;
  glowColorClass: string;
  size?: number;
  strokeWidth?: number;
}

function ProgressRing({ percentage, colorClass, glowColorClass, size = 96, strokeWidth = 8 }: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (Math.min(Math.max(percentage, 0), 100) / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className="stroke-zinc-800"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Circle with Glow */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className={`${colorClass} transition-all duration-500 ease-out`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          style={{
            filter: `drop-shadow(0 0 4px ${glowColorClass})`,
          }}
        />
      </svg>
      <div className="absolute text-sm font-semibold text-zinc-100">
        {Math.round(percentage)}%
      </div>
    </div>
  );
}

interface TimeBreakdownProps {
  productiveTime: number; // in minutes
  focusedTime: number; // in minutes
  unproductiveTime: number; // in minutes
  targetMinutes?: number;
}

export function TimeBreakdown({
  productiveTime,
  focusedTime,
  unproductiveTime,
  targetMinutes = 480, // default 8 hours (480 min)
}: TimeBreakdownProps) {
  const totalTracked = productiveTime + focusedTime + unproductiveTime;

  const productivePct = Math.min((productiveTime / targetMinutes) * 100, 100);
  const focusedPct = Math.min((focusedTime / targetMinutes) * 100, 100);
  const unproductivePct = Math.min((unproductiveTime / targetMinutes) * 100, 100);

  const formatHoursMins = (minutes: number) => {
    if (minutes < 60) return `${minutes} Min`;
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs} Hours ${mins} Min`;
  };

  return (
    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <h3 className="text-base font-semibold text-zinc-100 mb-6 flex items-center justify-between">
        <span>Time Breakdown</span>
        <span className="text-xs text-zinc-500 font-normal">Target: {formatHoursMins(targetMinutes)}</span>
      </h3>

      <div className="grid grid-cols-3 gap-4 items-center justify-items-center">
        {/* Productive ring */}
        <div className="flex flex-col items-center gap-3 text-center">
          <ProgressRing
            percentage={productivePct}
            colorClass="stroke-sky-400"
            glowColorClass="rgba(56, 189, 248, 0.4)"
          />
          <div>
            <div className="text-xs font-semibold text-zinc-100">{formatHoursMins(productiveTime)}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Productive</div>
          </div>
        </div>

        {/* Focused ring */}
        <div className="flex flex-col items-center gap-3 text-center">
          <ProgressRing
            percentage={focusedPct}
            colorClass="stroke-emerald-400"
            glowColorClass="rgba(52, 211, 153, 0.4)"
          />
          <div>
            <div className="text-xs font-semibold text-zinc-100">{formatHoursMins(focusedTime)}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Focused</div>
          </div>
        </div>

        {/* Unproductive ring */}
        <div className="flex flex-col items-center gap-3 text-center">
          <ProgressRing
            percentage={unproductivePct}
            colorClass="stroke-amber-400"
            glowColorClass="rgba(251, 191, 36, 0.4)"
          />
          <div>
            <div className="text-xs font-semibold text-zinc-100">{formatHoursMins(unproductiveTime)}</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Unproductive</div>
          </div>
        </div>
      </div>
    </div>
  );
}
