"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TEMPLATES, TemplateConfig } from "@/config/templates.config";
import { ArrowRight, CheckCircle2 } from "lucide-react";

function MiniTemplateCanvas({ template }: { template: TemplateConfig }) {
  const cat = template.category?.toLowerCase() || "minimal";

  // Tech & Developer dark header style
  if (cat === "developer" || template.id === "dev-template") {
    return (
      <div className="w-full h-full bg-[#FAF9F6] rounded-md overflow-hidden shadow-md flex flex-col text-zinc-900 border border-zinc-200/80 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="bg-zinc-950 px-3.5 py-2.5 text-white">
          <div className="text-[9px] font-bold tracking-tight">ALEX MORGAN</div>
          <div className="text-[6.5px] text-zinc-400 font-[family-name:var(--font-code-mono)]">
            Systems Engineer · github.com/amorgan
          </div>
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2 text-[6.5px] leading-[1.45] text-zinc-600">
          <div className="space-y-1">
            <div className="text-[6px] font-bold uppercase tracking-wider text-zinc-900">Experience</div>
            <div className="font-semibold text-zinc-800">Senior Engineer · Northstar Labs</div>
            <p>• Built distributed telemetry ingestion handling 90k events/s in Go &amp; Kafka.</p>
            <p>• Cut container cold-start overhead by 38% across AWS EKS clusters.</p>
          </div>
          <div className="flex flex-wrap gap-1 pt-1 border-t border-zinc-200">
            {["TypeScript", "Go", "PostgreSQL", "Docker"].map((s) => (
              <span key={s} className="px-1.5 py-0.5 bg-zinc-100 border border-zinc-200 rounded text-[6px] font-medium text-zinc-800">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Modern Sidebar two-column split layout
  if (cat === "modern" || template.id === "modern-pro") {
    return (
      <div className="w-full h-full bg-[#FAF9F6] rounded-md overflow-hidden shadow-md grid grid-cols-12 text-zinc-900 border border-zinc-200/80 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="col-span-4 bg-zinc-900 p-2.5 text-zinc-100 flex flex-col justify-between text-[6px]">
          <div className="space-y-1.5">
            <div className="w-6 h-6 rounded-full bg-zinc-700 border border-zinc-500 flex items-center justify-center text-[7px] font-semibold">
              PM
            </div>
            <div className="font-bold text-[7px] leading-tight">PRIYA MENON</div>
            <div className="text-zinc-400 text-[5.5px]">Product Designer &amp; UI Lead</div>
          </div>
          <div className="space-y-1 border-t border-zinc-700 pt-1.5 text-zinc-300">
            <div className="uppercase tracking-wider text-[5.5px] text-zinc-500">Skills</div>
            <div>Design Systems</div>
            <div>React / CSS</div>
            <div>Figma Tokens</div>
          </div>
        </div>
        <div className="col-span-8 p-3 flex flex-col justify-between text-[6px] leading-[1.45] text-zinc-600">
          <div className="space-y-1">
            <div className="font-bold uppercase tracking-wider text-zinc-900">Summary</div>
            <p>8 years shipping multi-brand enterprise software and design systems across SaaS teams.</p>
          </div>
          <div className="space-y-1 border-t border-zinc-200 pt-1.5">
            <div className="font-bold uppercase tracking-wider text-zinc-900">Selected Role</div>
            <div className="font-semibold text-zinc-800">Staff UI Engineer · Linear Flow</div>
            <p>• Rebuilt component kit cutting UI bundle weight by 31%.</p>
          </div>
        </div>
      </div>
    );
  }

  // Corporate Executive formal classic layout
  if (cat === "corporate" || template.id === "corporate-pro") {
    return (
      <div className="w-full h-full bg-[#FAF9F6] rounded-md p-3.5 shadow-md flex flex-col justify-between text-zinc-900 border border-zinc-200/80 border-t-[3px] border-t-zinc-900 transition-transform duration-300 group-hover:scale-[1.02]">
        <div className="text-center border-b border-zinc-300 pb-2 space-y-0.5">
          <div className="text-[9px] font-serif font-bold tracking-wide text-zinc-950">RAHUL SHARMA</div>
          <div className="text-[6px] text-zinc-500">Engineering Manager · Mumbai · +91 98XXX-XXXXX</div>
        </div>
        <div className="space-y-1 text-[6px] leading-[1.45] text-zinc-700">
          <div className="text-[6px] font-bold uppercase tracking-[0.12em] text-zinc-900 border-b border-zinc-200 pb-0.5">
            Leadership Experience
          </div>
          <div className="font-semibold text-zinc-900">VP Engineering · Meridian Fintech</div>
          <p>• Scaled core settlement engineering from 12 to 44 engineers across 4 squads.</p>
          <p>• Reduced quarterly cloud infrastructure spend by $1.4M via workload consolidation.</p>
        </div>
        <div className="border-t border-zinc-200 pt-1 text-[6px] text-zinc-600 flex justify-between">
          <span className="font-semibold text-zinc-800">MBA, Finance &amp; Systems</span>
          <span>2018</span>
        </div>
      </div>
    );
  }

  // Minimal / Fresher crisp single-column typeset specimen
  return (
    <div className="w-full h-full bg-[#FAF9F6] rounded-md p-3.5 shadow-md flex flex-col justify-between text-zinc-900 border border-zinc-200/80 transition-transform duration-300 group-hover:scale-[1.02]">
      <div className="space-y-0.5 border-b border-zinc-300 pb-2">
        <div className="text-[9px] font-bold tracking-tight text-zinc-950">
          {cat === "fresher" ? "ANANYA ROY" : "DAVID KIM"}
        </div>
        <div className="text-[6px] text-zinc-600">
          {cat === "fresher"
            ? "B.Tech CS ’26 · Open Source Contributor · ananya.dev"
            : "Software Engineer · Distributed Storage · davidkim.io"}
        </div>
      </div>

      <div className="space-y-1 text-[6px] leading-[1.45] text-zinc-700 py-1">
        <div className="font-bold uppercase tracking-[0.1em] text-zinc-900">
          {cat === "fresher" ? "Education & Projects" : "Work History"}
        </div>
        <p className="font-semibold text-zinc-800">
          {cat === "fresher" ? "Real-Time Code Sync Engine (Next.js)" : "Backend Engineer · Beacon Cloud"}
        </p>
        <p>• Implemented CRDT operational merging supporting 40+ concurrent editors under 25ms latency.</p>
        <p>• Added integration suite achieving 92% critical-path test coverage.</p>
      </div>

      <div className="flex gap-1 pt-1 border-t border-zinc-200">
        {(cat === "fresher" ? ["Python", "TypeScript", "SQL"] : ["Go", "React", "AWS"]).map((skill) => (
          <span
            key={skill}
            className="px-1.5 py-0.5 bg-zinc-100 border border-zinc-200 rounded text-[5.5px] font-semibold text-zinc-800"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TemplatePreviews() {
  const [templates, setTemplates] = useState<TemplateConfig[]>(TEMPLATES);
  const [selectedCat, setSelectedCat] = useState("all");

  useEffect(() => {
    fetch("/api/templates")
      .then((res) => res.json())
      .then((data) => {
        if (data.templates && Array.isArray(data.templates)) {
          setTemplates(data.templates);
        }
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(() => {
    const uniqueCats = Array.from(
      new Set(templates.map((t) => (t.category || "Modern").toLowerCase()))
    );
    return [
      { id: "all", label: "All Layouts" },
      ...uniqueCats.map((c) => ({
        id: c,
        label: c.charAt(0).toUpperCase() + c.slice(1),
      })),
    ];
  }, [templates]);

  const filtered =
    selectedCat === "all"
      ? templates.slice(0, 8)
      : templates.filter((t) => t.category?.toLowerCase() === selectedCat).slice(0, 8);

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 border-y border-white/[0.06] bg-[#0B0C0F]">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
              02 / Document Specimens
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-50">
              Typeset for recruiters{" "}
              <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
                and parser readability.
              </span>
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xl">
              Zero multi-layer image overlays or unreadable text boxes. Every layout exports clean, machine-selectable A4 typography.
            </p>
          </div>

          <Link href="/templates" className="shrink-0">
            <Button
              type="button"
              variant="outline"
              className="h-10 px-5 text-xs bg-[#121318] border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] hover:text-white flex items-center gap-2 rounded-md font-medium cursor-pointer"
            >
              <span>All Templates ({templates.length})</span>
              <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
            </Button>
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCat === cat.id
                  ? "bg-zinc-100 text-zinc-950 font-semibold"
                  : "bg-[#121318] border border-white/[0.08] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        {filtered.length === 0 ? (
          <div className="p-12 text-center rounded-xl bg-[#111216] border border-white/[0.08] space-y-3">
            <p className="text-sm font-medium text-zinc-200">No templates match this filter yet.</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelectedCat("all")}
              className="text-xs rounded-md"
            >
              Show All Layouts
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((tmpl) => (
              <div
                key={tmpl.id}
                className="group rounded-xl bg-[#111216] border border-white/[0.08] hover:border-white/[0.2] transition-colors overflow-hidden flex flex-col justify-between"
              >
                {/* Paper Specimen Mat */}
                <div className="relative h-64 bg-[#181920] p-5 border-b border-white/[0.06] flex flex-col justify-between overflow-hidden">
                  <MiniTemplateCanvas template={tmpl} />

                  {/* Hover Action Surface */}
                  <div className="absolute inset-0 bg-[#09090B]/85 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-5">
                    <Link href={`/onboarding?template=${tmpl.id}`} className="w-full">
                      <Button
                        type="button"
                        className="w-full h-9 text-xs bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Use Template
                      </Button>
                    </Link>
                    <span className="text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      ATS Score {tmpl.atsRating ?? 95}%
                    </span>
                  </div>
                </div>

                {/* Card Footer Metadata */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-[family-name:var(--font-code-mono)]">
                    <span className="uppercase tracking-wider text-zinc-400">{tmpl.category}</span>
                    <span className="text-emerald-400">ATS {tmpl.atsRating ?? 95}%</span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors">
                    {tmpl.name}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {tmpl.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
