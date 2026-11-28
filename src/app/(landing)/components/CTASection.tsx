"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Compass } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function CTASection() {
  const { isAuthenticated } = useAuth();
  const buildLink = isAuthenticated ? "/onboarding" : "/login?redirectTo=/onboarding";

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-sky-500/25 p-8 sm:p-14 text-center space-y-8 shadow-2xl shadow-black/60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(8, 148, 249, 0.18) 0%, rgba(136, 43, 245, 0.10) 40%, rgba(7, 10, 36, 0.96) 78%)",
        }}
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[550px] h-[320px] bg-gradient-to-r from-sky-500/12 via-blue-600/[0.08] to-transparent blur-[130px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-sky-500/25 text-cyan-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Instant Access • No Hidden Trials • No Watermarks</span>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-[-0.03em] leading-[1.08]">
            Your next interview starts with{" "}
            <span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">
              an unfair advantage.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Build ATS-optimized resumes, tailor every bullet to job descriptions in 1 click, and track your career growth with curated tech roadmaps.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link href={buildLink} className="w-full sm:w-auto">
            <Button
              type="button"
              className="w-full sm:w-auto h-12 px-8 text-sm bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.02] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Build Your Resume Now — It&apos;s Free</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <Link href="/career-roadmap" className="w-full sm:w-auto">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto h-12 px-7 text-sm bg-card/70 border-white/[0.12] text-foreground hover:bg-white/[0.08] hover:border-cyan-500/35 font-bold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Explore Career Roadmaps</span>
            </Button>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground pt-4 border-t border-white/[0.08]">
          <span className="flex items-center gap-1.5 font-medium text-foreground/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Zero Credit Card Required
          </span>
          <span className="flex items-center gap-1.5 font-medium text-foreground/80">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Watermark-Free Vector PDF &amp; DOCX
          </span>
          <span className="flex items-center gap-1.5 font-medium text-foreground/80">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Workday &amp; Greenhouse Compliant
          </span>
        </div>
      </motion.div>
    </section>
  );
}
