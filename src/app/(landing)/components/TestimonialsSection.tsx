"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PLAYBOOKS = [
  {
    index: "01",
    audience: "Students & Fresh Graduates",
    headline: "Lead with projects & academic fundamentals",
    summary:
      "Start with the Fresher & Student layout so GitHub repositories, hackathons, and coursework come first—without awkward empty employment gaps.",
    highlights: [
      "Follow Beginner → Intermediate skill roadmaps",
      "Attach live QR links directly onto campus fair PDFs",
      "Verify clean extraction before university portal uploads",
    ],
    ctaLabel: "Open Fresher Layout",
    href: "/onboarding?template=fresher-basic",
  },
  {
    index: "02",
    audience: "Working Software Engineers",
    headline: "Tailor quantified system bullets per role",
    summary:
      "Keep one master technical CV and spin off role-specific variations aligned to Backend, Frontend, or Full Stack job descriptions in seconds.",
    highlights: [
      "Highlight concrete latency, throughput, and scale outcomes",
      "Check keyword coverage against Greenhouse & Workday parses",
      "Export identical A4 PDF & editable DOCX snapshots",
    ],
    ctaLabel: "Open Developer Layout",
    href: "/onboarding?template=dev-template",
  },
  {
    index: "03",
    audience: "Stack Switchers & Tech Leads",
    headline: "Bridge domain gaps before technical screens",
    summary:
      "Transitioning into Cloud, DevOps, Java Microservices, or Data roles? Combine structured phase checklists with live voice screening drills.",
    highlights: [
      "Track milestone projects across 7 curated career paths",
      "Practice spoken architectural & behavioral STAR answers",
      "Share interactive case studies via your public /r/slug URL",
    ],
    ctaLabel: "Explore Career Roadmaps",
    href: "/career-roadmap",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 border-y border-white/[0.06] bg-[#0B0C0F]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
              04 / Role Playbooks
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-50">
              Structured workflows for{" "}
              <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
                every career stage.
              </span>
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
            Whether preparing for your first internship or targeting senior staff loops, pick the workflow tuned to your goal.
          </p>
        </div>

        {/* 3-Column Hairline Playbook Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-white/[0.08] rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] bg-[#0C0D10]">
          {PLAYBOOKS.map((track) => (
            <div key={track.index} className="p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-500">
                  <span>TRACK {track.index}</span>
                  <span>{track.audience}</span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-lg font-semibold text-zinc-100 leading-snug">
                    {track.headline}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                    {track.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-white/[0.06] text-xs text-zinc-300">
                  {track.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="font-[family-name:var(--font-code-mono)] text-zinc-500 text-[10px] mt-0.5">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={track.href}
                className="text-xs font-medium text-zinc-100 hover:text-white inline-flex items-center gap-1.5 pt-2 transition-colors group"
              >
                <span className="underline underline-offset-4 decoration-white/25 group-hover:decoration-white">
                  {track.ctaLabel}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
