"use client";

const PARSERS = [
  "Workday Recruit",
  "Greenhouse",
  "Lever Hire",
  "Oracle Taleo",
  "Ashby",
  "SmartRecruiters",
];

const BENCHMARKS = [
  {
    figure: "A4 · 300 DPI",
    label: "Clean Vector Output",
    detail: "Selectable PDF fonts, editable Word DOCX, and ATS-safe plain text with zero watermarks.",
  },
  {
    figure: "5+ Layouts",
    label: "Parser-Tested Presets",
    detail: "Single-column executive, fresher, developer, and split-sidebar grids verified against enterprise parsers.",
  },
  {
    figure: "7 Tracks",
    label: "Curated Roadmaps",
    detail: "Frontend, Backend, Full Stack, Java, Python, Data Analyst, and DevOps paths with checkbox sync.",
  },
  {
    figure: "$0 Forever",
    label: "Zero Export Paywalls",
    detail: "Full access to AI tailoring, OCR ATS checking, hosted portfolios, and unlimited downloads.",
  },
];

export function StatsSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#0B0C0F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Enterprise ATS Compatibility Strip */}
        <div className="py-5 border-b border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <span className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.14em] text-zinc-500 shrink-0">
            Verified text-stream compatibility
          </span>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {PARSERS.map((parser) => (
              <span
                key={parser}
                className="text-xs font-medium text-zinc-400 tracking-tight font-[family-name:var(--font-code-mono)]"
              >
                {parser}
              </span>
            ))}
          </div>
        </div>

        {/* 4-Column Hairline Spec Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
          {BENCHMARKS.map((item) => (
            <div key={item.label} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1.5">
              <div className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-50 font-[family-name:var(--font-code-mono)] tabular-nums">
                {item.figure}
              </div>
              <div className="text-xs font-semibold text-zinc-200">{item.label}</div>
              <p className="text-xs text-zinc-500 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
