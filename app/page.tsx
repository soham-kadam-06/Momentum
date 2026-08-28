"use client";

import React from "react";
import Link from "next/link";
import { Flame, Sparkles, TrendingUp, Hourglass, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between relative overflow-x-hidden font-sans">
      {/* Background glowing decorations */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-20 left-10 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[100px] -z-10"></div>

      {/* Top Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between border-b border-zinc-900/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Flame className="w-5 h-5 text-zinc-950 font-bold" />
          </div>
          <span className="text-lg font-bold tracking-wider text-white">MOMENTUM</span>
        </div>
        
        <Link 
          href="/login"
          className="text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800/80 px-4 py-2 rounded-xl"
        >
          Sign In
        </Link>
      </header>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto w-full px-6 py-20 md:py-32 flex flex-col items-center text-center space-y-8 flex-1 justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] uppercase font-bold tracking-widest text-emerald-400">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Now Powered by Groq AI</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]">
          Track Habits. Analyze Focus. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-sky-400">
            Unleash Your Productivity.
          </span>
        </h1>

        <p className="text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed">
          Log daily focus hours, manage custom mission columns, and receive instant, personalized productivity insights powered by ultra-fast Llama-3 model analysis.
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <Link
            href="/login"
            className="group flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-zinc-950 font-bold shadow-xl shadow-emerald-500/15 hover:shadow-emerald-500/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <span>Get Started For Free</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mini Showcase Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-16 md:pt-24 max-w-4xl text-left">
          {/* Card 1 */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
              <Hourglass className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200">Focus Timers</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Track productive, focused, and unproductive intervals. Log app breakdown lists in real-time.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/10 flex items-center justify-center text-sky-400 mb-4">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200">Mission Columns</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Organize your schedule across Daily, Weekly, and Monthly task checklists with dynamic progress bars.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/10 flex items-center justify-center text-purple-400 mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-zinc-200">Groq AI Analytics</h3>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
              Get detailed performance feedback summaries and habit suggestions instantly.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-6 py-8 border-t border-zinc-900/60 text-center text-xs text-zinc-600">
        <p>© {new Date().getFullYear()} Momentum. Built with Next.js, Firebase Auth & Groq.</p>
      </footer>
    </div>
  );
}
