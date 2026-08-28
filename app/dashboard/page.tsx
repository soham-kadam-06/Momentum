"use client";

import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Plus, Trash2, Sparkles, Check, Hourglass, Monitor, Calendar } from "lucide-react";
import { TimeBreakdown } from "@/components/analytics/time-breakdown";
import { Timeline } from "@/components/analytics/timeline";
import { HabitGrid } from "@/components/habits/habit-grid";
import { useAuth } from "@/hooks/use-auth";


// Define TypeScript interfaces for our state
interface Task {
  id: string;
  name: string;
  category: "daily" | "weekly" | "monthly";
  completed: boolean;
  description: string;
  progress: number; // 0 to 100
}

interface TimelineBlock {
  hour: string;
  productive: number;
  focused: number;
  unproductive: number;
}

interface AIInsights {
  dailyInsight: string;
  weeklyInsight: string;
  motivationQuote: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  // Load initial states or populate mockup data

  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Record<string, boolean>>({});
  const [timeline, setTimeline] = useState<TimelineBlock[]>([]);
  const [productiveTime, setProductiveTime] = useState(465); // 7h 45m
  const [focusedTime, setFocusedTime] = useState(130); // 2h 10m
  const [unproductiveTime, setUnproductiveTime] = useState(30); // 30m
  
  // Timer state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerType, setTimerType] = useState<"focused" | "productive" | "unproductive">("focused");

  // AI Insights State
  const [aiInsights, setAiInsights] = useState<AIInsights | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // New task input state
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState<"daily" | "weekly" | "monthly">("daily");
  const [newTaskDesc, setNewTaskDesc] = useState("");

  // Initialize data on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("momentum_tasks");
    const savedHabits = localStorage.getItem("momentum_habits");
    const savedTimeline = localStorage.getItem("momentum_timeline");
    const savedInsights = localStorage.getItem("momentum_insights");
    const savedTimes = localStorage.getItem("momentum_times");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    else {
      // Default tasks based on screenshot
      const defaultTasks: Task[] = [
        { id: "1", name: "Daily Tracking", category: "daily", completed: true, description: "Log daily logs and metrics", progress: 100 },
        { id: "2", name: "Daily Planner Setup", category: "daily", completed: false, description: "Schedule tasks and focus blocks", progress: 40 },
        { id: "3", name: "Daily Enhancement", category: "daily", completed: true, description: "Review and refine algorithms", progress: 100 },
        { id: "4", name: "Weekly Tasks Review", category: "weekly", completed: false, description: "Analyze weekly metrics and focus metrics", progress: 60 },
        { id: "5", name: "Weekly Content Layout", category: "weekly", completed: true, description: "Publish dev journals and content blocks", progress: 100 },
        { id: "6", name: "Weekly Reflection", category: "weekly", completed: false, description: "Reflect on accomplishments", progress: 20 },
        { id: "7", name: "Monthly Planning Session", category: "monthly", completed: true, description: "Align milestone targets and strategies", progress: 100 },
        { id: "8", name: "Monthly Training Plan", category: "monthly", completed: false, description: "Complete advanced system modules", progress: 50 },
      ];
      setTasks(defaultTasks);
      localStorage.setItem("momentum_tasks", JSON.stringify(defaultTasks));
    }

    if (savedHabits) setHabits(JSON.parse(savedHabits));
    else {
      // Mock some habit completions for the heatgrid
      const mockHabits: Record<string, boolean> = {};
      const today = new Date();
      for (let i = 0; i < 60; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        // Randomly complete ~60% of habits
        if (Math.random() > 0.4) {
          mockHabits[d.toISOString().split("T")[0]] = true;
        }
      }
      setHabits(mockHabits);
      localStorage.setItem("momentum_habits", JSON.stringify(mockHabits));
    }

    if (savedTimeline) setTimeline(JSON.parse(savedTimeline));
    else {
      // Mock daily timeline based on screenshot
      const mockTimeline: TimelineBlock[] = [
        { hour: "08:00", productive: 40, focused: 10, unproductive: 5 },
        { hour: "09:00", productive: 15, focused: 40, unproductive: 0 },
        { hour: "10:00", productive: 30, focused: 20, unproductive: 10 },
        { hour: "11:00", productive: 10, focused: 45, unproductive: 0 },
        { hour: "12:00", productive: 50, focused: 0, unproductive: 5 },
        { hour: "13:00", productive: 20, focused: 20, unproductive: 15 },
        { hour: "14:00", productive: 45, focused: 10, unproductive: 0 },
        { hour: "15:00", productive: 10, focused: 50, unproductive: 0 },
        { hour: "16:00", productive: 35, focused: 15, unproductive: 5 },
        { hour: "17:00", productive: 30, focused: 25, unproductive: 0 },
      ];
      setTimeline(mockTimeline);
      localStorage.setItem("momentum_timeline", JSON.stringify(mockTimeline));
    }

    if (savedInsights) setAiInsights(JSON.parse(savedInsights));
    if (savedTimes) {
      const times = JSON.parse(savedTimes);
      setProductiveTime(times.productive);
      setFocusedTime(times.focused);
      setUnproductiveTime(times.unproductive);
    }
  }, []);

  // Save states to localStorage whenever they change
  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem("momentum_tasks", JSON.stringify(newTasks));
  };

  const saveHabits = (newHabits: Record<string, boolean>) => {
    setHabits(newHabits);
    localStorage.setItem("momentum_habits", JSON.stringify(newHabits));
  };

  // Timer Tick
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
        
        // Add to the corresponding focus metric every 60 seconds
        setTimerSeconds((prevSecs) => {
          if (prevSecs >= 60) {
            if (timerType === "focused") setFocusedTime((t) => t + 1);
            else if (timerType === "productive") setProductiveTime((t) => t + 1);
            else setUnproductiveTime((t) => t + 1);
            
            // Save times
            localStorage.setItem(
              "momentum_times",
              JSON.stringify({
                productive: timerType === "productive" ? productiveTime + 1 : productiveTime,
                focused: timerType === "focused" ? focusedTime + 1 : focusedTime,
                unproductive: timerType === "unproductive" ? unproductiveTime + 1 : unproductiveTime,
              })
            );
            return 0;
          }
          return prevSecs;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerType, productiveTime, focusedTime, unproductiveTime]);

  const toggleTask = (id: string) => {
    const updated = tasks.map((task) => {
      if (task.id === id) {
        const completed = !task.completed;
        return { ...task, completed, progress: completed ? 100 : 30 };
      }
      return task;
    });
    saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    saveTasks(updated);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      name: newTaskName,
      category: newTaskCategory,
      completed: false,
      description: newTaskDesc || "No description provided",
      progress: 0,
    };

    saveTasks([...tasks, newTask]);
    setNewTaskName("");
    setNewTaskDesc("");
  };

  const toggleHabitDate = (dateStr: string) => {
    const updated = { ...habits };
    if (updated[dateStr]) {
      delete updated[dateStr];
    } else {
      updated[dateStr] = true;
    }
    saveHabits(updated);
  };

  const triggerAIInsights = async () => {
    setIsGeneratingAI(true);
    setAiError(null);
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasks,
          habits,
          focusSessions: { productiveTime, focusedTime, unproductiveTime },
          timeline,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to retrieve insights from the API endpoint.");
      }

      const data = await response.json();
      setAiInsights(data);
      localStorage.setItem("momentum_insights", JSON.stringify(data));
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "An error occurred while generating insights.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const getCategoryTasks = (cat: "daily" | "weekly" | "monthly") => {
    return tasks.filter((t) => t.category === cat);
  };

  return (
    <div className="flex-1 p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800/60 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Welcome back, {user?.displayName?.split(" ")[0] || "User"}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">Analyze and review your daily mission progression</p>
        </div>
        
        {/* Groq AI Button */}
        <button
          onClick={triggerAIInsights}
          disabled={isGeneratingAI}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-zinc-950 font-semibold shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
        >
          <Sparkles className={`w-5 h-5 group-hover:rotate-12 transition-transform ${isGeneratingAI ? "animate-spin" : ""}`} />
          {isGeneratingAI ? "Analyzing with Groq..." : "Generate AI Insights"}
        </button>
      </div>

      {/* AI Insights Panel */}
      {(aiInsights || isGeneratingAI || aiError) && (
        <div className="relative overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 border border-emerald-500/25 rounded-2xl p-6 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10"></div>
          
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-4">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span>AI Task Coach (Powered by Groq)</span>
          </div>

          {isGeneratingAI ? (
            <div className="space-y-3 py-4">
              <div className="h-4 bg-zinc-800 rounded-md animate-pulse w-3/4"></div>
              <div className="h-4 bg-zinc-800 rounded-md animate-pulse w-5/6"></div>
              <div className="h-4 bg-zinc-800 rounded-md animate-pulse w-2/3"></div>
            </div>
          ) : aiError ? (
            <div className="text-sm text-rose-400 py-2">
              ⚠️ {aiError}. Please verify that `GROQ_API_KEY` is correctly set in your `.env.local` file and reboot the server.
            </div>
          ) : (
            <div className="space-y-4">
              {aiInsights?.motivationQuote && (
                <p className="text-zinc-300 italic border-l-2 border-emerald-500 pl-4 text-sm font-medium py-1">
                  "{aiInsights.motivationQuote}"
                </p>
              )}
              <div className="grid md:grid-cols-2 gap-6 text-sm text-zinc-300">
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                  <div className="font-semibold text-zinc-100 mb-1">Daily Summary</div>
                  <p className="text-zinc-400 leading-relaxed text-xs">{aiInsights?.dailyInsight}</p>
                </div>
                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                  <div className="font-semibold text-zinc-100 mb-1">Weekly Patterns</div>
                  <p className="text-zinc-400 leading-relaxed text-xs">{aiInsights?.weeklyInsight}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Main Grid: Working Hours, Breakdown, Apps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Focus Timer / Working Hours */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-zinc-100 mb-1 flex items-center gap-2">
              <Hourglass className="w-5 h-5 text-emerald-400" />
              <span>Working Hours Tracker</span>
            </h3>
            <p className="text-xs text-zinc-400">Log and track productive focus segments</p>
          </div>

          <div className="my-8 flex flex-col items-center">
            {/* Live Clock Display */}
            <div className="text-4xl font-extrabold tracking-widest text-zinc-100 font-mono">
              {formatTimer(timerSeconds)}
            </div>
            
            {/* Type selector */}
            <div className="flex gap-2 mt-4 bg-zinc-950/80 p-1.5 rounded-lg border border-zinc-850">
              {(["focused", "productive", "unproductive"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTimerType(type)}
                  className={`text-[10px] font-semibold uppercase px-2.5 py-1.5 rounded-md transition-all ${
                    timerType === type
                      ? "bg-zinc-800 text-white shadow-sm"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                isTimerRunning
                  ? "bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20"
                  : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20"
              }`}
            >
              {isTimerRunning ? (
                <>
                  <Pause className="w-4 h-4" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Start Tracking
                </>
              )}
            </button>
            <button
              onClick={() => {
                setIsTimerRunning(false);
                setTimerSeconds(0);
              }}
              className="p-3 rounded-xl bg-zinc-800/80 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-700/30 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Time Breakdown Rings */}
        <TimeBreakdown
          productiveTime={productiveTime}
          focusedTime={focusedTime}
          unproductiveTime={unproductiveTime}
        />

        {/* Apps Used List */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          <h3 className="text-base font-semibold text-zinc-100 mb-1 flex items-center gap-2">
            <Monitor className="w-5 h-5 text-sky-400" />
            <span>Apps Used</span>
          </h3>
          <p className="text-xs text-zinc-400 mb-4">Focus times tracked per application</p>
          <div className="space-y-3">
            {[
              { name: "Figma", time: "7H 45M", color: "bg-rose-500" },
              { name: "Telegram", time: "2H 10M", color: "bg-sky-500" },
              { name: "VS Code", time: "1H 30M", color: "bg-blue-600" },
              { name: "Browser", time: "0H 30M", color: "bg-amber-500" },
            ].map((app) => (
              <div key={app.name} className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${app.color}`}></div>
                  <span className="text-xs font-semibold text-zinc-200">{app.name}</span>
                </div>
                <span className="text-xs font-mono text-zinc-500">{app.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Columns Task Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-3">
          <h2 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-400" />
            <span>Mission Columns</span>
          </h2>
          <span className="text-xs text-zinc-500 font-medium">Click checkboxes to complete tasks</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(["daily", "weekly", "monthly"] as const).map((cat) => {
            const catTasks = getCategoryTasks(cat);
            const total = catTasks.length;
            const completed = catTasks.filter((t) => t.completed).length;
            const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

            return (
              <div key={cat} className="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5 shadow-xl flex flex-col justify-between min-h-[360px]">
                <div>
                  {/* Category Title & Progress */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-300">{cat} Tasks</h3>
                    <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded-md font-mono text-zinc-400">
                      {completed}/{total}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-zinc-950 rounded-full h-1.5 mb-5 overflow-hidden border border-zinc-850">
                    <div
                      style={{ width: `${percentage}%` }}
                      className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                    ></div>
                  </div>

                  {/* Task List */}
                  <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                    {catTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`flex items-start justify-between p-3 rounded-xl border transition-all duration-150 group ${
                          task.completed
                            ? "bg-emerald-500/5 border-emerald-500/20 text-zinc-400"
                            : "bg-zinc-950/40 border-zinc-850 hover:border-zinc-800 text-zinc-100"
                        }`}
                      >
                        <div className="flex gap-2.5 items-start">
                          <button
                            onClick={() => toggleTask(task.id)}
                            className={`w-4 h-4 rounded mt-0.5 border flex items-center justify-center transition-all cursor-pointer ${
                              task.completed
                                ? "bg-emerald-500 border-emerald-400 text-zinc-950"
                                : "border-zinc-700 hover:border-zinc-500"
                            }`}
                          >
                            {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
                          </button>
                          <div>
                            <div className={`text-xs font-semibold ${task.completed ? "line-through text-zinc-500" : ""}`}>
                              {task.name}
                            </div>
                            <div className="text-[10px] text-zinc-500 mt-0.5">{task.description}</div>
                          </div>
                        </div>

                        <button
                          onClick={() => deleteTask(task.id)}
                          className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-rose-400 transition-opacity p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {catTasks.length === 0 && (
                      <div className="text-center py-6 text-xs text-zinc-600 font-medium">No tasks logged.</div>
                    )}
                  </div>
                </div>

                {/* Add task form for this category */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newTaskName.trim() || newTaskCategory !== cat) return;
                    handleAddTask(e);
                  }}
                  className="mt-4 pt-3 border-t border-zinc-850/60 flex items-center gap-1.5"
                >
                  <input
                    type="text"
                    placeholder={`Add new ${cat} task...`}
                    value={newTaskCategory === cat ? newTaskName : ""}
                    onChange={(e) => {
                      setNewTaskCategory(cat);
                      setNewTaskName(e.target.value);
                    }}
                    className="flex-1 bg-zinc-950/80 border border-zinc-850 rounded-lg px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-700 placeholder-zinc-600"
                  />
                  <button
                    type="submit"
                    onClick={() => setNewTaskCategory(cat)}
                    className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-750 text-zinc-300 hover:text-white border border-zinc-700/50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
              </div>
            );
          })}
        </div>
      </div>

      {/* Habit Heatmap Section */}
      <HabitGrid completions={habits} onToggleDate={toggleHabitDate} />

      {/* Timeline Section */}
      <Timeline data={timeline} />
    </div>
  );
}
