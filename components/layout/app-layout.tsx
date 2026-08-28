"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "./sidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // If not loading, check authorization
    if (!loading) {
      const isPublicRoute = pathname === "/" || pathname === "/login";
      if (!user && !isPublicRoute) {
        router.push("/login");
      } else if (user && pathname === "/login") {
        router.push("/dashboard");
      }
    }
  }, [user, loading, pathname, router]);

  // Loading Screen
  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-950 text-zinc-100">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold tracking-wider text-zinc-400">LOADING MOMENTUM...</p>
        </div>
      </div>
    );
  }

  const isPublicPage = pathname === "/" || pathname === "/login";

  return (
    <div className="h-full flex bg-zinc-950 text-zinc-100 font-sans">
      {!isPublicPage && <Sidebar />}
      <main className="flex-1 h-screen overflow-y-auto bg-zinc-950 flex flex-col">
        {children}
      </main>
    </div>
  );
}
