"use client";

import React from "react";

interface TimelineBlock {
  hour: string; // e.g., "09:00"
  productive: number; // minutes, max 60
  focused: number; // minutes, max 60
  unproductive: number; // minutes, max 60
}

interface TimelineProps {
  data: TimelineBlock[];
}

export function Timeline({ data }: TimelineProps) {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-zinc-100">Timeline</h3>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-400"></span>
            <span className="text-zinc-400">Focused</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-sky-400"></span>
            <span className="text-zinc-400">Productive</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-amber-400"></span>
            <span className="text-zinc-400">Unproductive</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Hourly Blocks Container */}
        <div className="grid grid-cols-12 gap-2 h-32 pt-2 items-end">
          {data.map((block) => {
            const total = block.productive + block.focused + block.unproductive;
            const idle = Math.max(0, 60 - total);

            // Percentages relative to 60 minutes
            const focusPct = (block.focused / 60) * 100;
            const prodPct = (block.productive / 60) * 100;
            const unprodPct = (block.unproductive / 60) * 100;
            const idlePct = (idle / 60) * 100;

            return (
              <div key={block.hour} className="flex flex-col items-center h-full justify-end group relative cursor-pointer">
                {/* Visual stacked bar */}
                <div className="w-full flex flex-col justify-end bg-zinc-850 rounded-lg overflow-hidden h-24 relative hover:ring-2 hover:ring-zinc-700 transition-all duration-150">
                  {/* Idle (Transparent/top) */}
                  <div style={{ height: `${idlePct}%` }} className="w-full bg-zinc-950/20"></div>
                  {/* Unproductive (Amber) */}
                  {unprodPct > 0 && (
                    <div
                      style={{ height: `${unprodPct}%` }}
                      className="w-full bg-amber-500/80 hover:bg-amber-400 transition-colors"
                    ></div>
                  )}
                  {/* Productive (Sky) */}
                  {prodPct > 0 && (
                    <div
                      style={{ height: `${prodPct}%` }}
                      className="w-full bg-sky-500/80 hover:bg-sky-400 transition-colors"
                    ></div>
                  )}
                  {/* Focused (Emerald) */}
                  {focusPct > 0 && (
                    <div
                      style={{ height: `${focusPct}%` }}
                      className="w-full bg-emerald-500/80 hover:bg-emerald-400 transition-colors"
                    ></div>
                  )}
                </div>

                {/* Hour label */}
                <span className="text-[10px] text-zinc-500 mt-2 font-mono">{block.hour}</span>

                {/* Hover Tooltip */}
                <div className="absolute bottom-full mb-2 bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none z-50 text-[10px] space-y-1 w-28">
                  <div className="font-semibold text-zinc-300 border-b border-zinc-850 pb-1 mb-1">Hour: {block.hour}</div>
                  <div className="text-emerald-400 flex justify-between">
                    <span>Focused:</span>
                    <span>{block.focused}m</span>
                  </div>
                  <div className="text-sky-400 flex justify-between">
                    <span>Productive:</span>
                    <span>{block.productive}m</span>
                  </div>
                  <div className="text-amber-400 flex justify-between">
                    <span>Unprod:</span>
                    <span>{block.unproductive}m</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
