"use client";

import Link from "next/link";
import type { CareerRoadmap } from "@/types/career-roadmap.types";
import { Trophy, Sparkles, CheckCircle2, ArrowRight, X, FileText } from "lucide-react";

interface CompletionModalProps {
  roadmap: CareerRoadmap;
  isOpen: boolean;
  onClose: () => void;
}

export function CompletionModal({
  roadmap,
  isOpen,
  onClose,
}: CompletionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-w-lg w-full rounded-3xl bg-[#090D16] border border-cyan-500/40 shadow-2xl p-6 sm:p-8 space-y-6 text-center overflow-hidden">
        {/* Decorative Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-cyan-500/30 to-transparent blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-muted-foreground hover:text-white bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Trophy Icon */}
        <div className="relative mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-sky-500/20 to-blue-500/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-xl shadow-sky-500/20">
          <Trophy className="w-10 h-10 animate-bounce" />
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center text-[10px] font-black">
            ✓
          </div>
        </div>

        {/* Congratulations Text */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-sky-500/25 text-cyan-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curriculum Completed!</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Congratulations! 🎉
          </h2>
          <p className="text-xs sm:text-sm text-foreground/80 max-w-md mx-auto leading-relaxed">
            You have successfully completed 100% of the{" "}
            <strong className="text-cyan-300">{roadmap.title}</strong> curriculum,
            checked off all core concepts, and completed your hands-on milestone projects.
          </p>
        </div>

        {/* Achievement Card */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2 text-left">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ready for Job Applications & Technical Interviews</span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Now is the perfect time to build a tailored ATS-optimized resume emphasizing your newly acquired skills and milestone projects.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5 pt-2">
          <Link
            href={`/onboarding?role=${encodeURIComponent(roadmap.title)}`}
            onClick={onClose}
            className="w-full py-3 px-5 rounded-xl bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] font-black text-sm shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <FileText className="w-4 h-4 stroke-[2.5]" />
            <span>Generate ATS Resume for {roadmap.title}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-muted-foreground hover:text-white transition-colors"
          >
            Review Roadmap Modules
          </button>
        </div>
      </div>
    </div>
  );
}

