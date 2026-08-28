"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, Calendar, Zap } from "lucide-react";
import { TimeBreakdown } from "@/components/analytics/time-breakdown";
import { Timeline } from "@/components/analytics/timeline";
import { HabitGrid } from "@/components/habits/habit-grid";
import { Footer } from "@/components/layout/footer";
import { useAuth } from "@/hooks/use-auth";
import { getUserData, updateUserFields, TimelineBlock } from "@/lib/firestore";

export default function Analytics() {
  const { user } = useAuth();
  const [timeline, setTimeline] = useState<TimelineBlock[]>([]);
  const [habits, setHabits] = useState<Record<string, boolean>>({});
  const [productiveTime, setProductiveTime] = useState(465);
  const [focusedTime, setFocusedTime] = useState(130);
  const [unproductiveTime, setUnproductiveTime] = useState(30);

  useEffect(() => {
    async function loadData() {
      if (user?.uid) {
        try {
          const data = await getUserData(user.uid);
          if (data) {
            if (data.timeline) setTimeline(data.timeline);
            if (data.habits) setHabits(data.habits);
            if (data.timeStats) {
              setProductiveTime(data.timeStats.productiveTime ?? 465);
              setFocusedTime(data.timeStats.focusedTime ?? 130);
              setUnproductiveTime(data.timeStats.unproductiveTime ?? 30);
            }
            return;
          }
        } catch (e) {
          console.error("Failed to load user analytics from Firestore:", e);
        }
      }

      const savedTimeline = localStorage.getItem("momentum_timeline");
      const savedHabits = localStorage.getItem("momentum_habits");
      const savedTimes = localStorage.getItem("momentum_times");

      if (savedTimeline) setTimeline(JSON.parse(savedTimeline));
      if (savedHabits) setHabits(JSON.parse(savedHabits));
      if (savedTimes) {
        const times = JSON.parse(savedTimes);
        setProductiveTime(times.productive);
        setFocusedTime(times.focused);
        setUnproductiveTime(times.unproductive);
      }
    }

    loadData();
  }, [user]);

  const toggleHabitDate = (dateStr: string) => {
    const updated = { ...habits };
    if (updated[dateStr]) {
      delete updated[dateStr];
    } else {
      updated[dateStr] = true;
    }
    setHabits(updated);
    localStorage.setItem("momentum_habits", JSON.stringify(updated));
    if (user?.uid) {
      updateUserFields(user.uid, { habits: updated });
    }
  };

  const getWeeklyCompletions = () => {
    const totalDays = 60;
    const completedCount = Object.values(habits).filter(Boolean).length;
    const rate = Math.round((completedCount / totalDays) * 100);
    return { completedCount, rate };
  };

  const { rate: habitSuccessRate } = getWeeklyCompletions();
  const totalFocusedHours = Math.round((focusedTime + productiveTime) / 60);

  return (
    <div className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/60 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Analytics</h1>
          <p className="text-sm text-zinc-400 mt-1">Deep-dive reports on focus distribution and habits</p>
        </div>
      </div>

      {/* Analytics Summary Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/10">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400">Total Focus Time</div>
            <div className="text-2xl font-bold text-zinc-100 mt-0.5">{totalFocusedHours} Hours</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Focused + Productive logged</div>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 border border-sky-500/10">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400">Habit Success Rate</div>
            <div className="text-2xl font-bold text-zinc-100 mt-0.5">{habitSuccessRate}%</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Completions over last 60 days</div>
          </div>
        </div>

        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/10">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-zinc-400">Current Streak</div>
            <div className="text-2xl font-bold text-zinc-100 mt-0.5">8 Days</div>
            <div className="text-[10px] text-zinc-500 mt-0.5">Highest monthly streak: 18d</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TimeBreakdown
          productiveTime={productiveTime}
          focusedTime={focusedTime}
          unproductiveTime={unproductiveTime}
        />
        <Timeline data={timeline} />
      </div>

      {/* Global Heatmap */}
      <HabitGrid completions={habits} onToggleDate={toggleHabitDate} />

      {/* Footer */}
      <div className="-mx-8 -mb-8 pt-8">
        <Footer />
      </div>
    </div>
  );
}
