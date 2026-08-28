"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { LayoutDashboard, BarChart3, CheckSquare, LogOut, Flame, Settings } from "lucide-react";
import Image from "next/image";

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Tasks", href: "/dashboard?tab=tasks", icon: CheckSquare },
  ];

  return (
    <aside className="w-64 bg-zinc-950 text-zinc-100 flex flex-col h-screen border-r border-zinc-800/50 p-6 shrink-0 justify-between">
      {/* Top Section */}
      <div className="space-y-8 flex-1">
        {/* Brand logo */}
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Flame className="w-5 h-5 text-zinc-950 font-bold" />
          </div>
          <span className="text-xl font-bold tracking-wider text-white">MOMENTUM</span>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            // Handle simple active logic
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? "bg-zinc-900 text-white border border-zinc-800/50 shadow-inner"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/60"
                }`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? "text-emerald-400" : "text-zinc-400 group-hover:text-zinc-200"
                }`} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section - User Profile & Logout */}
      {user && (
        <div className="space-y-4 pt-6 border-t border-zinc-900">
          <div className="flex items-center gap-3 px-2 py-1">
            {user.photoURL ? (
              <Image
                src={user.photoURL}
                alt={user.displayName || "User avatar"}
                width={36}
                height={36}
                className="rounded-full border border-zinc-800/80 shadow-md object-cover"
                unoptimized // Since mock URLs can be unsplash strings
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-emerald-400 border border-zinc-700/50">
                {user.displayName?.charAt(0) || "U"}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-zinc-200 truncate">
                {user.displayName || "Momentum User"}
              </div>
              <div className="text-[10px] text-zinc-500 truncate">
                {user.email || "user@momentum.io"}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={logout}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
            <button className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-zinc-500 hover:text-zinc-300 border border-zinc-800/60 transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
