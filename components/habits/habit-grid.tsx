"use client";

import React, { useMemo } from "react";

interface HabitGridProps {
  completions: Record<string, boolean>; // date string "YYYY-MM-DD" -> completed boolean
  onToggleDate: (dateStr: string) => void;
}

export function HabitGrid({ completions, onToggleDate }: HabitGridProps) {
  // Generate dates for the last 15 weeks (105 days) to fit nicely on the screen
  const gridData = useMemo(() => {
    const dates: Date[] = [];
    const today = new Date();
    
    // Start from 15 weeks ago (aligned to start of week, Sunday)
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 15 * 7);
    const startDayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - startDayOfWeek); // Roll back to Sunday

    const currentDate = new Date(startDate);
    const end = new Date(today);
    // Allow grid to extend to end of the current week (Saturday)
    const endDayOfWeek = end.getDay();
    end.setDate(end.getDate() + (6 - endDayOfWeek));

    while (currentDate <= end) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  }, [completions]);

  // Group by day of week (0 to 6) to render rows
  const rows = useMemo(() => {
    const days: Date[][] = Array.from({ length: 7 }, () => []);
    gridData.forEach((date) => {
      const day = date.getDay();
      days[day].push(date);
    });
    return days;
  }, [gridData]);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  const formatTooltip = (date: Date, completed: boolean) => {
    const options: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric", year: "numeric" };
    const dateFormatted = date.toLocaleDateString(undefined, options);
    return `${dateFormatted}: ${completed ? "Completed" : "No completion"}`;
  };

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <h3 className="text-base font-semibold text-zinc-100 mb-4 flex items-center justify-between">
        <span>Habit Tracking Heatmap</span>
        <span className="text-xs text-zinc-500 font-normal">Click a cell to toggle completion</span>
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
        {/* Row labels */}
        <div className="grid grid-rows-7 text-[10px] text-zinc-500 h-28 pr-1 items-center justify-end font-mono">
          <span>S</span>
          <span>M</span>
          <span>T</span>
          <span>W</span>
          <span>T</span>
          <span>F</span>
          <span>S</span>
        </div>

        {/* Heatmap grid */}
        <div className="flex-1">
          <div className="grid grid-flow-col grid-rows-7 gap-1.5 h-28 auto-cols-max">
            {gridData.map((date) => {
              const dateStr = formatDate(date);
              const isCompleted = !!completions[dateStr];
              const isToday = dateStr === new Date().toISOString().split("T")[0];

              return (
                <button
                  key={dateStr}
                  onClick={() => onToggleDate(dateStr)}
                  title={formatTooltip(date, isCompleted)}
                  className={`w-3.5 h-3.5 rounded-sm transition-all duration-150 relative group outline-none ${
                    isCompleted
                      ? "bg-emerald-500 hover:bg-emerald-400 shadow-sm shadow-emerald-500/25"
                      : isToday
                      ? "border border-zinc-500 bg-zinc-800/50 hover:bg-zinc-700/50"
                      : "bg-zinc-800 hover:bg-zinc-700"
                  }`}
                >
                  {/* Custom Tooltip */}
                  <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2.5 py-1 text-[10px] font-medium text-zinc-100 bg-zinc-950 border border-zinc-850 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {formatTooltip(date, isCompleted)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-[10px] text-zinc-500 font-mono">
        <span>Less</span>
        <span className="w-3.5 h-3.5 rounded-sm bg-zinc-800"></span>
        <span className="w-3.5 h-3.5 rounded-sm bg-emerald-500"></span>
        <span>More</span>
      </div>
    </div>
  );
}
