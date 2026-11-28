"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/navigation/UserMenu";
import { TemplatesPanel } from "@/components/templates/TemplatesPanel";

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Top Floating Glass Header */}
      <header className="sticky top-0 z-40 w-full h-16 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-emerald-400 flex items-center justify-center text-slate-950 font-black text-xs shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              RF
            </div>
            <span className="font-extrabold text-base tracking-tight text-foreground">
              Resume<span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">Forge</span>
            </span>
          </Link>
          <span className="text-muted-foreground/40 hidden sm:inline">/</span>
          <span className="text-xs font-semibold text-muted-foreground hidden sm:inline">Template Library</span>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button
              type="button"
              variant="outline"
              className="h-9 px-4 text-xs bg-card/60 border-white/[0.08] hover:bg-white/[0.06] hover:border-cyan-500/30 text-foreground font-semibold rounded-xl cursor-pointer"
            >
              Dashboard
            </Button>
          </Link>
          <Link href="/onboarding">
            <Button
              type="button"
              className="h-9 px-4 text-xs bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-extrabold rounded-xl shadow-md shadow-cyan-500/20 cursor-pointer"
            >
              Build Resume
            </Button>
          </Link>
          <UserMenu />
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full flex-1 p-4 sm:p-8">
        <TemplatesPanel />
      </main>
    </div>
  );
}
