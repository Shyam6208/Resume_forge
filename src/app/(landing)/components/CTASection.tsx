"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export function CTASection() {
  const { isAuthenticated } = useAuth();
  const buildLink = isAuthenticated ? "/onboarding" : "/login?redirectTo=/onboarding";

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 border-t border-white/[0.08] bg-[#0B0C0F]">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
          Ready When You Are
        </div>

        <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-zinc-50">
          Draft once. Tailor cleanly{" "}
          <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
            for every role.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto leading-relaxed">
          Create a new A4 resume from verified layouts or upload your existing PDF for a deterministic ATS compatibility audit.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href={buildLink} className="w-full sm:w-auto">
            <Button
              type="button"
              className="w-full sm:w-auto h-11 px-7 text-sm bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Create Free Resume</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          <Link href="/career-roadmap" className="w-full sm:w-auto">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto h-11 px-6 text-sm bg-[#121318] border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] hover:text-white font-medium rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Browse Career Roadmaps</span>
            </Button>
          </Link>
        </div>

        <div className="pt-4 text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-500">
          No credit card · No trial countdown · Clean A4 PDF &amp; DOCX exports
        </div>
      </div>
    </section>
  );
}
