"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Check,
  Copy,
  FileSearch,
  ExternalLink,
  QrCode,
  Volume2,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type ShowcaseTab = "tailor" | "ats" | "voice" | "roadmap" | "portfolio";

const TABS: { id: ShowcaseTab; index: string; label: string }[] = [
  { id: "tailor", index: "01", label: "JD Tailor" },
  { id: "ats", index: "02", label: "ATS Check" },
  { id: "voice", index: "03", label: "Voice Prep" },
  { id: "roadmap", index: "04", label: "Roadmaps" },
  { id: "portfolio", index: "05", label: "Portfolio" },
];

export function HeroSection() {
  const { isAuthenticated } = useAuth();
  const buildLink = isAuthenticated ? "/onboarding" : "/login?redirectTo=/onboarding";
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("tailor");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#09090B]">
      {/* Subtle architectural hairline backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Headline & Direct CTAs */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex items-center gap-3 text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-400">
              <span>00 / Career Engineering Suite</span>
              <span className="h-px w-8 bg-white/[0.15]" />
              <span className="text-zinc-300">Free &amp; Watermark-Free</span>
            </div>

            <h1 className="text-[clamp(2.35rem,4vw+0.5rem,3.85rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-zinc-50">
              Write resumes that clear parsers{" "}
              <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-200">
                and earn the callback.
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed max-w-xl">
              Diff your bullets against real job descriptions, audit PDF and DOCX files for Workday and Greenhouse readability, rehearse spoken technical interviews, and track 7 structured developer roadmaps.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Link href={buildLink}>
                <Button
                  type="button"
                  className="w-full sm:w-auto h-11 px-6 text-sm bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Build Resume — Free</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>

              <Link href="/ats-checker">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto h-11 px-5 text-sm bg-[#111216] border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] hover:text-white font-medium rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileSearch className="w-4 h-4 text-zinc-400" />
                  <span>Scan Existing Resume</span>
                </Button>
              </Link>

              <Link
                href="/editor/test"
                className="text-[13px] font-medium text-zinc-400 hover:text-zinc-100 px-2 py-2 text-center transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white/60"
              >
                Try interactive demo
              </Link>
            </div>

            {/* Technical Guarantees Footer */}
            <div className="pt-5 border-t border-white/[0.08] grid grid-cols-3 gap-4 text-xs">
              <div>
                <div className="font-[family-name:var(--font-code-mono)] text-zinc-200 font-medium">A4 · 300 DPI</div>
                <div className="text-zinc-500 mt-0.5">Vector PDF &amp; DOCX</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-code-mono)] text-zinc-200 font-medium">Zero Locks</div>
                <div className="text-zinc-500 mt-0.5">No export paywalls</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-code-mono)] text-zinc-200 font-medium">/r/slug + QR</div>
                <div className="text-zinc-500 mt-0.5">Synced web profile</div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Tactile Product Workbench */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/[0.1] bg-[#0F1014] shadow-2xl shadow-black/70 overflow-hidden">
              {/* Tool Switcher Bar */}
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/[0.08] bg-[#13141A]">
                <div className="flex items-center gap-1 overflow-x-auto">
                  {TABS.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                          isActive
                            ? "bg-zinc-100 text-zinc-950 font-semibold"
                            : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]"
                        }`}
                      >
                        <span
                          className={`font-[family-name:var(--font-code-mono)] text-[10px] ${
                            isActive ? "text-zinc-600" : "text-zinc-500"
                          }`}
                        >
                          {tab.index}
                        </span>
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/editor/test"
                  className="hidden sm:inline-flex items-center gap-1 text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-400 hover:text-zinc-100 shrink-0 transition-colors"
                >
                  <span>Live Studio</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              {/* Active Tool Surface */}
              <div className="p-4 sm:p-5 min-h-[410px] flex flex-col justify-between bg-[#0D0E12]">
                {activeTab === "tailor" && (
                  <div className="space-y-4">
                    {/* JD Diff Inspector */}
                    <div className="rounded-lg border border-white/[0.08] bg-[#131419] p-3.5 space-y-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-400">
                          JD Diff · Backend Systems Engineer
                        </span>
                        <span className="font-[family-name:var(--font-code-mono)] text-emerald-400">
                          Match 58% → 96%
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="p-2.5 rounded border border-rose-500/20 bg-rose-950/20 text-zinc-400 font-[family-name:var(--font-code-mono)] text-[11px] leading-relaxed">
                          <span className="text-rose-400 mr-2">-</span>
                          Worked on checkout APIs and optimized database queries for our platform.
                        </div>
                        <div className="p-2.5 rounded border border-emerald-500/25 bg-emerald-950/20 text-zinc-200 font-[family-name:var(--font-code-mono)] text-[11px] leading-relaxed">
                          <span className="text-emerald-400 mr-2">+</span>
                          Architected checkout microservices with{" "}
                          <span className="text-blue-300 underline decoration-blue-400/50 underline-offset-2">
                            gRPC &amp; Kafka
                          </span>
                          , cutting p99 latency by 44% across{" "}
                          <span className="text-emerald-300 font-medium">99.99% uptime</span>.
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-400">
                        <span>Injected: Distributed Systems · gRPC · Kafka · p99 SLA</span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              "Architected checkout microservices with gRPC & Kafka, cutting p99 latency by 44% across 99.99% uptime."
                            )
                          }
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 cursor-pointer transition-colors"
                        >
                          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Real Tactile Warm-White A4 Paper Preview */}
                    <div className="rounded-lg bg-[#FAF9F6] text-zinc-900 p-4 shadow-md border border-zinc-200/80 space-y-2.5">
                      <div className="flex items-baseline justify-between border-b border-zinc-300 pb-2">
                        <div>
                          <div className="text-[13px] font-bold tracking-tight text-zinc-950">Alex Morgan</div>
                          <div className="text-[10px] text-zinc-600">
                            San Francisco, CA · alex@morgan.dev · github.com/alexmorgan
                          </div>
                        </div>
                        <span className="font-[family-name:var(--font-code-mono)] text-[9px] text-zinc-500">
                          A4 · Minimal White
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-zinc-500">
                          Experience
                        </div>
                        <div className="flex items-baseline justify-between text-[10px] font-semibold text-zinc-900">
                          <span>Senior Backend Engineer · Northstar Commerce</span>
                          <span className="text-[9px] font-normal text-zinc-500">2023 — Present</span>
                        </div>
                        <ul className="text-[10px] text-zinc-700 leading-snug list-disc pl-3.5 space-y-0.5">
                          <li>
                            Architected checkout microservices with gRPC &amp; Kafka, cutting p99 latency by 44% across 99.99% uptime.
                          </li>
                          <li>
                            Led PostgreSQL read-replica partitioning across 14M monthly orders with zero downtime migrations.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "ats" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-white/[0.08] bg-[#131419]">
                      <div>
                        <span className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-400">
                          Deterministic Audit Score
                        </span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="text-3xl font-semibold tabular-nums text-zinc-50">96</span>
                          <span className="text-xs text-zinc-500 font-[family-name:var(--font-code-mono)]">/ 100</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[11px] font-[family-name:var(--font-code-mono)]">
                        PARSER SAFE
                      </span>
                    </div>

                    <div className="rounded-lg border border-white/[0.08] bg-[#131419] divide-y divide-white/[0.06]">
                      {[
                        { check: "Text stream extractable (PDF / DOCX / OCR)", parser: "Workday · Greenhouse", ok: "Passed" },
                        { check: "Standard semantic headings & date tokens", parser: "Lever · Ashby", ok: "Passed" },
                        { check: "Zero multi-column table text scrambling", parser: "Oracle Taleo", ok: "Passed" },
                        { check: "Action verbs & quantified impact density", parser: "9 / 11 bullets", ok: "Strong" },
                      ].map((row) => (
                        <div key={row.check} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                          <div>
                            <div className="text-zinc-200 font-medium">{row.check}</div>
                            <div className="text-[11px] text-zinc-500 font-[family-name:var(--font-code-mono)]">
                              {row.parser}
                            </div>
                          </div>
                          <span className="text-[11px] font-[family-name:var(--font-code-mono)] text-emerald-400 shrink-0">
                            {row.ok}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-zinc-500">Supports PDF, PNG/JPG OCR &amp; DOCX uploads</span>
                      <Link
                        href="/ats-checker"
                        className="text-zinc-100 hover:underline underline-offset-4 font-medium inline-flex items-center gap-1"
                      >
                        <span>Run scan free</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {activeTab === "voice" && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg border border-white/[0.08] bg-[#131419] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-md border border-white/[0.1] bg-white/[0.04] flex items-center justify-center text-zinc-200">
                          <Volume2 className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-zinc-100">Technical Screening Session</div>
                          <div className="text-[11px] text-zinc-400">Timed microphone prompt + STAR rubric</div>
                        </div>
                      </div>
                      <span className="font-[family-name:var(--font-code-mono)] text-xs text-zinc-300 tabular-nums">
                        01:38 / 02:00
                      </span>
                    </div>

                    <div className="p-4 rounded-lg border border-white/[0.08] bg-[#131419] space-y-2.5">
                      <div className="text-[10px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
                        Interviewer Prompt #02
                      </div>
                      <p className="text-sm text-zinc-100 leading-relaxed">
                        &ldquo;Walk me through a time a production database query regressed p99 latency. How did you isolate the bottleneck and validate the fix?&rdquo;
                      </p>
                      <div className="pt-2 flex items-center gap-1 h-7">
                        <span className="w-1 bg-zinc-400 rounded-full eq-bar-1" />
                        <span className="w-1 bg-zinc-200 rounded-full eq-bar-2" />
                        <span className="w-1 bg-zinc-400 rounded-full eq-bar-3" />
                        <span className="w-1 bg-zinc-100 rounded-full eq-bar-4" />
                        <span className="w-1 bg-zinc-300 rounded-full eq-bar-5" />
                        <span className="w-1 bg-zinc-400 rounded-full eq-bar-3" />
                        <span className="w-1 bg-zinc-200 rounded-full eq-bar-2" />
                        <span className="text-[11px] text-zinc-500 font-[family-name:var(--font-code-mono)] ml-3">
                          Capturing key metrics: indexing, EXPLAIN ANALYZE, connection pool
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 text-xs">
                      {[
                        { label: "Clarity", value: "9.2 / 10" },
                        { label: "STAR Structure", value: "Complete" },
                        { label: "Metric Recall", value: "3 cited" },
                      ].map((m) => (
                        <div key={m.label} className="p-3 rounded-lg border border-white/[0.08] bg-[#131419]">
                          <div className="text-[10px] text-zinc-500 uppercase font-[family-name:var(--font-code-mono)]">
                            {m.label}
                          </div>
                          <div className="text-xs font-semibold text-zinc-100 mt-1">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "roadmap" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-400">
                        7 Curated Engineering Tracks · Non-AI Verified Curriculum
                      </span>
                      <span className="text-emerald-400 font-[family-name:var(--font-code-mono)] text-[11px]">
                        Progress Synced
                      </span>
                    </div>

                    <div className="rounded-lg border border-white/[0.08] bg-[#131419] divide-y divide-white/[0.06]">
                      {[
                        { role: "Full Stack Developer", stack: "Next.js · Postgres · Auth", pct: 74 },
                        { role: "Frontend Developer", stack: "TypeScript · React · Web Perf", pct: 88 },
                        { role: "Backend Developer", stack: "APIs · Caching · Queues", pct: 52 },
                        { role: "DevOps Engineer", stack: "Docker · Kubernetes · Terraform", pct: 35 },
                      ].map((t) => (
                        <div key={t.role} className="p-3.5 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <div>
                              <span className="font-medium text-zinc-100">{t.role}</span>
                              <span className="text-zinc-500 ml-2 text-[11px]">{t.stack}</span>
                            </div>
                            <span className="font-[family-name:var(--font-code-mono)] text-zinc-300 tabular-nums">
                              {t.pct}%
                            </span>
                          </div>
                          <div className="h-1 bg-white/[0.07] rounded-full overflow-hidden">
                            <div className="h-full bg-zinc-200 rounded-full" style={{ width: `${t.pct}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-zinc-500">Also includes Java, Python &amp; Data Analyst</span>
                      <Link
                        href="/career-roadmap"
                        className="text-zinc-100 hover:underline underline-offset-4 font-medium inline-flex items-center gap-1"
                      >
                        <span>Explore all 7 roadmaps</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {activeTab === "portfolio" && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-lg border border-white/[0.08] bg-[#131419] flex items-center justify-between text-xs">
                      <span className="font-[family-name:var(--font-code-mono)] text-zinc-200">
                        resumeforge.app/r/alex-morgan
                      </span>
                      <span className="font-[family-name:var(--font-code-mono)] text-[11px] text-emerald-400">
                        Public Link Ready
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                      <div className="sm:col-span-8 p-4 rounded-lg border border-white/[0.08] bg-[#131419] space-y-2.5">
                        <div className="text-sm font-semibold text-zinc-100">Alex Morgan</div>
                        <div className="text-xs text-zinc-400">
                          Full Stack &amp; Distributed Systems Engineer
                        </div>
                        <p className="text-xs text-zinc-500 leading-relaxed pt-1">
                          Updates automatically whenever you save your resume. Includes clean print stylesheet and direct project case studies.
                        </p>
                      </div>

                      <div className="sm:col-span-4 p-4 rounded-lg border border-white/[0.08] bg-[#131419] flex flex-col items-center justify-center text-center gap-2">
                        <div className="p-2 rounded bg-white">
                          <QrCode className="w-16 h-16 text-zinc-950" />
                        </div>
                        <span className="text-[10px] font-[family-name:var(--font-code-mono)] text-zinc-400">
                          SVG / PNG QR
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-zinc-500">Toggle public / private visibility anytime</span>
                      <Link
                        href={buildLink}
                        className="text-zinc-100 hover:underline underline-offset-4 font-medium inline-flex items-center gap-1"
                      >
                        <span>Publish your profile</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="pt-3 mt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-500">
                  <span>SYNCHRONIZED STUDIO PREVIEW</span>
                  <span>NO WATERMARK GUARANTEE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
