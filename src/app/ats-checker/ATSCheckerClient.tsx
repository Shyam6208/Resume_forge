"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ATSCheckerPanel } from "@/components/ats/ATSCheckerPanel";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";
import { ArrowRight } from "lucide-react";

export function ATSCheckerClient() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 h-16 bg-background/85 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 flex items-center justify-between shadow-sm">
        <Link href="/" className="flex items-center gap-2.5 group">
          <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform" />
          <span className="font-black text-base text-foreground tracking-tight">
            ResumeForge
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground hidden sm:block px-3 py-1.5 transition-colors"
          >
            Dashboard
          </Link>
          <Link
            href="/templates"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground hidden sm:block px-3 py-1.5 transition-colors"
          >
            Templates
          </Link>
          <Link href="/onboarding">
            <Button
              type="button"
              className="h-9 px-4 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-lg shadow-sky-500/20 flex items-center gap-1.5 border-0 cursor-pointer"
            >
              <span>Build Free Resume</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8">
        <ATSCheckerPanel />
      </main>
    </div>
  );
}
