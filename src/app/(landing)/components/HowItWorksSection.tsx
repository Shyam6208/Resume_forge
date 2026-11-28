"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, Minus } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Select a parser-safe layout",
    desc: "Pick single-column executive, fresher, developer, or split-sidebar presets engineered for clean text extraction.",
    tag: "Workday & Greenhouse Safe",
  },
  {
    step: "02",
    title: "Import PDF or draft structured bullets",
    desc: "Bring in an existing CV or start cleanly. Convert generic responsibilities into quantified outcome statements.",
    tag: "OCR & DOCX Parsing",
  },
  {
    step: "03",
    title: "Align with a target job description",
    desc: "Compare against hiring requirements in one click and inspect missing technical skills before submitting.",
    tag: "Live Keyword Match",
  },
  {
    step: "04",
    title: "Export clean files & rehearse",
    desc: "Download watermark-free A4 PDF or editable Word DOCX, enable your QR portfolio, and drill voice questions.",
    tag: "Zero Export Locks",
  },
];

const COMPARISON = [
  {
    feature: "Watermark-free PDF & DOCX export",
    resumeforge: "Included free",
    others: "Locked behind $24/mo trial",
  },
  {
    feature: "1-Click JD keyword tailoring",
    resumeforge: "Full bullet diffing included",
    others: "Separate paid upgrade",
  },
  {
    feature: "OCR ATS diagnostics (PDF / Image / DOCX)",
    resumeforge: "Unlimited checks",
    others: "Basic keyword count only",
  },
  {
    feature: "Live Voice Mock Interview simulator",
    resumeforge: "Built-in with STAR feedback",
    others: "Not included",
  },
  {
    feature: "Hosted Web Portfolio & QR badge",
    resumeforge: "Live /r/your-slug route",
    others: "Not included",
  },
  {
    feature: "7 Developer Career Roadmaps",
    resumeforge: "Curated non-AI tracks",
    others: "Not included",
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-20">
      {/* 4-Step Editorial Workflow */}
      <div className="space-y-10">
        <div className="space-y-3 max-w-2xl">
          <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
            03 / Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-50">
            From rough experience notes to{" "}
            <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
              submission-ready dossier.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] bg-[#0C0D10]">
          {STEPS.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`p-6 text-left flex flex-col justify-between gap-6 transition-colors cursor-pointer ${
                  isSelected ? "bg-[#14151B]" : "bg-[#0C0D10] hover:bg-[#101116]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-[family-name:var(--font-code-mono)] text-xs font-semibold ${
                        isSelected ? "text-zinc-100" : "text-zinc-500"
                      }`}
                    >
                      STEP {item.step}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-zinc-100" : "bg-white/[0.12]"
                      }`}
                    />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100 leading-snug">{item.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-white/[0.06] text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-500">
                  {item.tag}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Transparent Platform Ledger */}
      <div className="rounded-xl border border-white/[0.08] bg-[#0C0D10] p-6 sm:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
              Pricing Transparency
            </div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
              No checkout surprise after you finish writing.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Many builders let you spend an hour typing before blocking PDF downloads behind a recurring subscription. Everything here ships unrestricted.
            </p>
          </div>
          <Link href="/onboarding" className="shrink-0">
            <Button
              type="button"
              className="h-10 px-5 text-xs bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Start Free Resume</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th className="py-3 pr-4 font-[family-name:var(--font-code-mono)] text-[11px] uppercase tracking-wider text-zinc-500 font-medium">
                  Capability
                </th>
                <th className="py-3 px-4 font-[family-name:var(--font-code-mono)] text-[11px] uppercase tracking-wider text-zinc-100 font-semibold w-1/3">
                  ResumeForge
                </th>
                <th className="py-3 pl-4 font-[family-name:var(--font-code-mono)] text-[11px] uppercase tracking-wider text-zinc-500 font-medium w-1/3">
                  Conventional Builders
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {COMPARISON.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 pr-4 font-medium text-zinc-200">{row.feature}</td>
                  <td className="py-3.5 px-4 text-zinc-100 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{row.resumeforge}</span>
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-zinc-500">
                    <span className="inline-flex items-center gap-2">
                      <Minus className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                      <span>{row.others}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
