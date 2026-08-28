"use client";

import React from "react";
import { useAuth } from "@/hooks/use-auth";
import { Flame, Sparkles, AlertCircle } from "lucide-react";

export default function Login() {
  const { loginWithGoogle, loading, isFirebaseSetup, authError } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 relative overflow-hidden px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl -z-10 animate-pulse duration-3000"></div>

      {/* Main Container */}
      <div className="w-full max-w-md bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-xl relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl"></div>

        {/* Brand/Logo */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/20 mb-4 animate-bounce">
            <Flame className="w-8 h-8 text-zinc-950 font-bold" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-wider text-white">MOMENTUM</h1>
          <p className="text-xs text-zinc-400 mt-2 max-w-xs">
            Unlock your productivity potential. Track habits, log tasks, and receive smart analysis reports.
          </p>
        </div>

        {/* Integration Alert */}
        {!isFirebaseSetup && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-[11px] text-amber-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 mt-0.5 shrink-0 animate-pulse" />
            <div>
              <span className="font-semibold block mb-0.5">Development Simulation Mode</span>
              Add your Firebase Web API key to <code className="bg-zinc-800 px-1 py-0.5 rounded">.env.local</code> to open the real Google account chooser.
            </div>
          </div>
        )}

        {/* Error Alert */}
        {authError && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-[11px] text-rose-300 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-400" />
            <div>
              <span className="font-semibold block mb-0.5">Authentication Error</span>
              {authError}
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={loginWithGoogle}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-5 rounded-2xl bg-zinc-100 hover:bg-white text-zinc-950 font-bold transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              fill="#EA4335"
            />
          </svg>
          {loading ? "Connecting to Google..." : "Continue with Google"}
        </button>

        {/* Footer */}
        <div className="mt-8 text-center text-[10px] text-zinc-500">
          By signing in, you agree to our Terms of Service & Privacy Policy.
        </div>
      </div>
    </div>
  );
}
