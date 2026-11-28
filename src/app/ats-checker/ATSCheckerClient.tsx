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
          <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-blue-600/25 group-hover:scale-105 transition-transform" />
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
              className="h-9 px-4 text-xs bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/25 flex items-center gap-1.5 border-0 cursor-pointer"
            >
              <span>Build Free Resume</span>
              <ArrowRight className="w-3.5 h-3.5 text-white" />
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
