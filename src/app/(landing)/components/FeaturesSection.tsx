"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  QrCode,
  Volume2,
} from "lucide-react";

export function FeaturesSection() {
  const [tailorState, setTailorState] = useState<"after" | "before">("after");
  const [exportFormat, setExportFormat] = useState<"pdf" | "docx" | "txt">("pdf");
  const [copiedOutreach, setCopiedOutreach] = useState(false);

  const handleCopyOutreach = () => {
    navigator.clipboard.writeText(
      "Hi hiring team — I shared an updated resume tailored for the Senior Frontend Systems role highlighting my work cutting bundle payloads by 48% and scaling WebSocket feeds to 45k req/sec: resumeforge.app/r/alex-morgan"
    );
    setCopiedOutreach(true);
    setTimeout(() => setCopiedOutreach(false), 1800);
  };

  return (
    <section id="features" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Editorial Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="space-y-3 max-w-2xl">
          <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
            01 / Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-50">
            Everything between your draft{" "}
            <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
              and the interview loop.
            </span>
          </h2>
        </div>
        <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
          Integrated editing, parser diagnostics, export tooling, and learning tracks inside one workspace—no context switching.
        </p>
      </div>

      {/* Connected Hairline Bento Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
        {/* 1. 1-Click JD Tailoring (8 cols) */}
        <div className="md:col-span-8 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
                Keyword Alignment
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">Job Description Auto-Tailor</h3>
              <p className="text-xs text-zinc-400">
                Maps missing terms from the target posting directly onto your real experience bullets.
              </p>
            </div>

            <div className="inline-flex p-0.5 rounded-md bg-[#14151A] border border-white/[0.08] self-start sm:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setTailorState("before")}
                className={`px-3 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                  tailorState === "before"
                    ? "bg-white/[0.1] text-zinc-100"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Original (60%)
              </button>
              <button
                type="button"
                onClick={() => setTailorState("after")}
                className={`px-3 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  tailorState === "after"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Tailored (96%)
              </button>
            </div>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 space-y-3">
            <div className="flex items-center justify-between text-[11px] font-[family-name:var(--font-code-mono)]">
              <span className="text-zinc-500">Target: Lead Frontend Engineer</span>
              <span className={tailorState === "after" ? "text-emerald-400" : "text-rose-400"}>
                {tailorState === "after" ? "96% keyword coverage" : "60% keyword coverage"}
              </span>
            </div>

            {tailorState === "after" ? (
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-[family-name:var(--font-code-mono)]">
                &ldquo;Architected modular Next.js micro-frontends using{" "}
                <span className="text-blue-300 underline decoration-blue-400/50 underline-offset-2">
                  Zustand &amp; WebSockets
                </span>
                , reducing initial JS payload by 48% while sustaining 45,000 req/sec during peak traffic.&rdquo;
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed line-through decoration-rose-500/40 font-[family-name:var(--font-code-mono)]">
                &ldquo;Built frontend features for our web app using React and Redux and collaborated with backend engineers.&rdquo;
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] font-[family-name:var(--font-code-mono)] text-zinc-400">
              <span>Matched tokens:</span>
              {["Next.js", "WebSockets", "48% payload reduction", "45k req/sec"].map((token) => (
                <span
                  key={token}
                  className="px-2 py-0.5 rounded border border-white/[0.08] bg-white/[0.03] text-zinc-300"
                >
                  {token}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>Rewrites preserve factual metrics from your draft</span>
            <Link
              href="/editor/test"
              className="text-zinc-200 hover:text-white font-medium inline-flex items-center gap-1 transition-colors"
            >
              <span>Test inside demo editor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2. ATS Audit Breakdown (4 cols) */}
        <div className="md:col-span-4 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
              OCR &amp; Structural Audit
            </div>
            <h3 className="text-lg font-semibold text-zinc-100">ATS Diagnostic Scanner</h3>
            <p className="text-xs text-zinc-400">
              Upload any existing PDF, image, or DOCX to inspect extractability before applying.
            </p>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 space-y-3">
            <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-2.5">
              <span className="text-2xl font-semibold tabular-nums text-zinc-50 font-[family-name:var(--font-code-mono)]">
                98 / 100
              </span>
              <span className="text-[10px] font-[family-name:var(--font-code-mono)] uppercase text-emerald-400">
                Verified Readable
              </span>
            </div>

            <div className="space-y-2.5">
              {[
                { label: "Workday / Greenhouse Parse", pct: 100 },
                { label: "Standard Section Labels", pct: 100 },
                { label: "Quantified Bullet Density", pct: 94 },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-zinc-400">{metric.label}</span>
                    <span className="font-[family-name:var(--font-code-mono)] text-zinc-200 tabular-nums">
                      {metric.pct}%
                    </span>
                  </div>
                  <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-zinc-200 rounded-full" style={{ width: `${metric.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/ats-checker"
            className="text-xs text-zinc-200 hover:text-white font-medium inline-flex items-center justify-between transition-colors"
          >
            <span>Open ATS Scanner</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3. Live Voice Interview Simulator (4 cols) */}
        <div className="md:col-span-4 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
              Spoken Rehearsal
            </div>
            <h3 className="text-base font-semibold text-zinc-100">Voice Mock Interview</h3>
            <p className="text-xs text-zinc-400">
              Answer role-specific questions aloud under a real screening timer.
            </p>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 space-y-3">
            <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-code-mono)] text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-zinc-200">
                <Volume2 className="w-3.5 h-3.5" />
                Live Prompt
              </span>
              <span>01:45</span>
            </div>

            <div className="h-8 flex items-center justify-center gap-1 bg-[#0C0D10] rounded px-3 border border-white/[0.05]">
              <span className="w-1 bg-zinc-400 rounded-full eq-bar-1" />
              <span className="w-1 bg-zinc-200 rounded-full eq-bar-2" />
              <span className="w-1 bg-zinc-400 rounded-full eq-bar-3" />
              <span className="w-1 bg-zinc-100 rounded-full eq-bar-4" />
              <span className="w-1 bg-zinc-300 rounded-full eq-bar-5" />
              <span className="w-1 bg-zinc-400 rounded-full eq-bar-3" />
              <span className="w-1 bg-zinc-200 rounded-full eq-bar-2" />
              <span className="w-1 bg-zinc-400 rounded-full eq-bar-4" />
            </div>

            <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
              &ldquo;Describe an architectural trade-off between delivery speed and fault tolerance.&rdquo;
            </p>
          </div>

          <div className="text-xs text-zinc-500">
            Includes STAR rubric breakdown
          </div>
        </div>

        {/* 4. Print Export Spec (4 cols) */}
        <div className="md:col-span-4 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
              Clean Document Formats
            </div>
            <h3 className="text-base font-semibold text-zinc-100">PDF, DOCX &amp; Plain Text</h3>
            <p className="text-xs text-zinc-400">
              Strict A4 pagination with selectable fonts—no watermarks on free accounts.
            </p>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 space-y-3">
            <div className="grid grid-cols-3 gap-1 p-0.5 rounded bg-[#0C0D10] border border-white/[0.06]">
              {(["pdf", "docx", "txt"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExportFormat(fmt)}
                  className={`py-1 rounded text-[11px] font-[family-name:var(--font-code-mono)] uppercase transition-colors cursor-pointer ${
                    exportFormat === fmt
                      ? "bg-zinc-100 text-zinc-950 font-semibold"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <div>
                <div className="font-[family-name:var(--font-code-mono)] font-medium uppercase text-zinc-200">
                  {exportFormat === "pdf"
                    ? "resume.pdf"
                    : exportFormat === "docx"
                    ? "resume.docx"
                    : "resume.txt"}
                </div>
                <div className="text-[11px] text-zinc-500">
                  {exportFormat === "pdf"
                    ? "A4 · Embedded text stream"
                    : exportFormat === "docx"
                    ? "Microsoft Word XML editable"
                    : "Raw UTF-8 ATS stream"}
                </div>
              </div>
              <Download className="w-4 h-4 text-zinc-400" />
            </div>
          </div>

          <div className="text-xs text-zinc-500">Ready for automated intake forms</div>
        </div>

        {/* 5. Web Portfolio + QR (4 cols) */}
        <div className="md:col-span-4 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
              Live Web Profile
            </div>
            <h3 className="text-base font-semibold text-zinc-100">Hosted Portfolio &amp; QR</h3>
            <p className="text-xs text-zinc-400">
              Publish a synced public link with downloadable vector QR badges.
            </p>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 flex items-center gap-4">
            <div className="p-1.5 bg-white rounded shrink-0">
              <QrCode className="w-12 h-12 text-zinc-950" />
            </div>
            <div className="min-w-0 space-y-1">
              <div className="font-[family-name:var(--font-code-mono)] text-xs font-medium text-zinc-200 truncate">
                /r/alex-morgan
              </div>
              <p className="text-[11px] text-zinc-500 leading-snug">
                Printable SVG/PNG QR codes and instant public/private visibility toggle.
              </p>
            </div>
          </div>

          <div className="text-xs text-zinc-500">Real-time sync with editor saves</div>
        </div>

        {/* 6. Structured Career Roadmaps (8 cols) */}
        <div className="md:col-span-8 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-1">
              <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
                Structured Skill Progression
              </div>
              <h3 className="text-lg font-semibold text-zinc-100">7 Curated Career Roadmaps</h3>
              <p className="text-xs text-zinc-400">
                Static, verified curricula with phase milestones, official documentation, and task sync—zero LLM hallucinations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { title: "Frontend Developer", meta: "React 19 · Next.js · TypeScript", stage: "Phase 3 / 4" },
              { title: "Full Stack Developer", meta: "APIs · Postgres · Auth · Deploy", stage: "Phase 2 / 4" },
              { title: "Java & Backend Systems", meta: "Java 21 · Spring Boot · Kafka", stage: "Ready" },
              { title: "DevOps & Data Tracks", meta: "Docker · K8s · Python · SQL", stage: "Ready" },
            ].map((track) => (
              <div
                key={track.title}
                className="p-3.5 rounded-lg bg-[#111217] border border-white/[0.07] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-zinc-200 truncate">{track.title}</div>
                  <div className="text-[11px] text-zinc-500 truncate mt-0.5">{track.meta}</div>
                </div>
                <span className="font-[family-name:var(--font-code-mono)] text-[10px] text-zinc-400 shrink-0">
                  {track.stage}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-zinc-500">Includes hands-on capstone projects &amp; job prep checklists</span>
            <Link
              href="/career-roadmap"
              className="text-zinc-200 hover:text-white font-medium inline-flex items-center gap-1 transition-colors"
            >
              <span>Browse all 7 roadmaps</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 7. Direct Recruiter Outreach (4 cols) */}
        <div className="md:col-span-4 bg-[#0C0D10] p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-1">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-500">
              Application Follow-up
            </div>
            <h3 className="text-base font-semibold text-zinc-100">Recruiter Note Composer</h3>
            <p className="text-xs text-zinc-400">
              Draft concise cold notes referencing concrete metrics directly from your saved resume.
            </p>
          </div>

          <div className="rounded-lg bg-[#111217] border border-white/[0.07] p-4 space-y-3">
            <p className="text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-400 line-clamp-3 leading-relaxed">
              &ldquo;Hi team — shared a tailored resume highlighting 48% bundle reduction &amp; 45k req/sec WebSocket scaling: resumeforge.app/r/alex-morgan&rdquo;
            </p>
            <button
              type="button"
              onClick={handleCopyOutreach}
              className="w-full h-9 rounded-md bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.1] text-zinc-100 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedOutreach ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied Note</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Copy Sample Note</span>
                </>
              )}
            </button>
          </div>

          <div className="text-xs text-zinc-500">Pairs directly with Job Tracker tab</div>
        </div>
      </div>
    </section>
  );
}
