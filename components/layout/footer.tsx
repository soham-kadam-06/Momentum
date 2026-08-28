"use client";

import React from "react";
import Link from "next/link";
import { Flame, Globe, Code, Heart, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-900 text-zinc-400 text-xs py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand & Description */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Flame className="w-4 h-4 text-zinc-950 font-bold" />
            </div>
            <span className="text-base font-bold tracking-wider text-white">MOMENTUM</span>
          </div>
          <p className="text-zinc-500 leading-relaxed text-xs">
            High-performance habit tracking and task analytics dashboard powered by Groq AI and Firebase.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              title="Source Code"
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white transition-colors border border-zinc-800/60 cursor-pointer"
            >
              <Code className="w-4 h-4" />
            </a>
            <a
              href="https://momentum.io"
              target="_blank"
              rel="noreferrer"
              title="Official Website"
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 text-zinc-400 hover:text-white transition-colors border border-zinc-800/60 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-zinc-200 font-semibold text-xs uppercase tracking-wider">Product</h4>
          <ul className="space-y-2 text-zinc-500">
            <li>
              <Link href="/dashboard" className="hover:text-zinc-300 transition-colors">
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/analytics" className="hover:text-zinc-300 transition-colors">
                Analytics
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-zinc-300 transition-colors">
                Sign In / Sign Up
              </Link>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div className="space-y-3">
          <h4 className="text-zinc-200 font-semibold text-xs uppercase tracking-wider">Features</h4>
          <ul className="space-y-2 text-zinc-500">
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Habit Heatmap Grid</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
              <span>Focus Timers & Breakdown</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              <span>Groq Llama-3 AI Coach</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              <span>Firebase Sync</span>
            </li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="space-y-3">
          <h4 className="text-zinc-200 font-semibold text-xs uppercase tracking-wider">Engine</h4>
          <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Groq Llama-3.3-70b</span>
            </div>
            <p className="text-[11px] text-zinc-500">
              Generates sub-second daily & weekly productivity insight reports.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-6 border-t border-zinc-900/80 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
        <div className="flex items-center gap-1">
          <span>© {new Date().getFullYear()} Momentum. Built with</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline mx-0.5" />
          <span>using Next.js & Firebase.</span>
        </div>
        <div className="flex items-center gap-6 text-zinc-500">
          <a href="#" className="hover:text-zinc-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-zinc-400 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
