"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/navigation/UserMenu";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";
import { TemplatesPanel } from "@/components/templates/TemplatesPanel";

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Top Floating Glass Header */}
      <header className="sticky top-0 z-40 w-full h-16 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform" />
            <span className="font-extrabold text-base tracking-tight text-foreground">
              Resume<span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">Forge</span>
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
              className="h-9 px-4 text-xs bg-card/60 border-white/[0.08] hover:bg-white/[0.06] hover:border-sky-500/30 text-foreground font-semibold rounded-xl cursor-pointer"
            >
              Dashboard
            </Button>
          </Link>
          <Link href="/onboarding">
            <Button
              type="button"
              className="h-9 px-4 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-md shadow-sky-500/20 cursor-pointer"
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
