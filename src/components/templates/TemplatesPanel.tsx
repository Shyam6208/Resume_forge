"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { TEMPLATES as BUILTIN_TEMPLATES, TemplateConfig } from "@/config/templates.config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  LayoutTemplate,
} from "lucide-react";

// Module-level cache so dynamic templates never re-fetch on tab switches
let cachedTemplatesList: TemplateConfig[] | null = null;

function MiniTemplatePreview({ template }: { template: TemplateConfig }) {
  const cat = template.category?.toLowerCase() || "minimal";

  if (cat === "developer" || template.id === "dev-template") {
    return (
      <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-md flex flex-col text-slate-900 transform group-hover:scale-[1.03] transition-transform duration-300 select-none">
        <div className="bg-slate-900 px-3.5 py-2.5 text-white space-y-0.5">
          <div className="text-[10px] font-black tracking-wide">ALEX MORGAN</div>
          <div className="text-[8px] text-cyan-300 font-mono">Full Stack Engineer • github.com/alex</div>
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="h-2 w-1/3 bg-slate-800 rounded" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
            <div className="h-1.5 w-11/12 bg-slate-200 rounded" />
            <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
          </div>
          <div className="flex gap-1 pt-1">
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[8px] font-bold text-cyan-800 rounded">React</span>
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[8px] font-bold text-cyan-800 rounded">Node.js</span>
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[8px] font-bold text-cyan-800 rounded">AWS</span>
          </div>
        </div>
      </div>
    );
  }

  if (cat === "modern" || template.id === "modern-pro") {
    return (
      <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-md grid grid-cols-12 text-slate-900 transform group-hover:scale-[1.03] transition-transform duration-300 select-none">
        <div className="col-span-4 bg-slate-800 p-2.5 text-white flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="w-6 h-6 rounded-full bg-cyan-400/20 border border-cyan-400/40" />
            <div className="h-1.5 w-full bg-white/80 rounded" />
            <div className="h-1 w-3/4 bg-cyan-300/60 rounded" />
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full bg-white/25 rounded" />
            <div className="h-1 w-4/5 bg-white/25 rounded" />
          </div>
        </div>
        <div className="col-span-8 p-3 flex flex-col justify-between">
          <div className="space-y-1">
            <div className="text-[9px] font-black text-slate-900">PRIYA MENON</div>
            <div className="h-1.5 w-full bg-slate-200 rounded" />
            <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
          </div>
          <div className="space-y-1">
            <div className="h-2 w-1/2 bg-slate-700 rounded" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
            <div className="h-1.5 w-11/12 bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (cat === "corporate" || template.id === "corporate-pro") {
    return (
      <div className="w-full h-full bg-white rounded-lg p-3.5 shadow-md flex flex-col justify-between text-slate-900 border-t-4 border-indigo-900 transform group-hover:scale-[1.03] transition-transform duration-300 select-none">
        <div className="text-center border-b border-slate-200 pb-2 space-y-1">
          <div className="text-[10px] font-black tracking-widest text-indigo-950">RAHUL SHARMA</div>
          <div className="h-1.5 w-2/3 mx-auto bg-slate-400 rounded" />
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-1/3 bg-indigo-900/80 rounded" />
          <div className="h-1.5 w-full bg-slate-200 rounded" />
          <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-100">
          <span>EXECUTIVE A4</span>
          <span className="text-emerald-700 font-bold">ATS {template.atsRating ?? 92}%</span>
        </div>
      </div>
    );
  }

  if (cat === "fresher" || template.id === "fresher-basic") {
    return (
      <div className="w-full h-full bg-white rounded-lg p-3.5 shadow-md flex flex-col justify-between text-slate-900 border-l-4 border-emerald-600 transform group-hover:scale-[1.03] transition-transform duration-300 select-none">
        <div className="flex items-start justify-between border-b border-slate-200 pb-2">
          <div>
            <div className="text-[10px] font-black tracking-tight text-slate-900">ANANYA ROY</div>
            <div className="text-[7px] font-semibold text-emerald-700">B.Tech CS &apos;26 • GPA 9.2</div>
          </div>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">
            NEW GRAD
          </span>
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[7px] font-extrabold uppercase tracking-wider text-emerald-700">
            Academic Projects
          </div>
          <div className="h-1.5 w-full bg-slate-200 rounded" />
          <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
        </div>
        <div className="flex gap-1">
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">Java</span>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">Python</span>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">DSA</span>
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-100">
          <span>EDUCATION-FIRST A4</span>
          <span className="text-emerald-700 font-bold flex items-center gap-0.5">
            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
            ATS {template.atsRating ?? 96}%
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white rounded-lg p-3.5 shadow-md flex flex-col justify-between text-slate-900 transform group-hover:scale-[1.03] transition-transform duration-300 select-none">
      <div className="space-y-1 border-b border-neutral-300 pb-2">
        <div className="text-[10px] font-black tracking-tight text-neutral-900">DAVID KIM</div>
        <div className="text-[7px] text-neutral-500 font-medium">Staff Product Designer • Seattle</div>
      </div>
      <div className="space-y-1.5 py-1">
        <div className="h-2 w-1/3 bg-neutral-800 rounded" />
        <div className="h-1.5 w-full bg-neutral-200 rounded" />
        <div className="h-1.5 w-5/6 bg-neutral-200 rounded" />
      </div>
      <div className="space-y-1">
        <div className="h-2 w-1/4 bg-neutral-700 rounded" />
        <div className="h-1.5 w-4/5 bg-neutral-200 rounded" />
      </div>
      <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1 border-t border-slate-100">
        <span>MINIMAL • SINGLE COLUMN</span>
        <span className="text-emerald-700 font-bold flex items-center gap-0.5">
          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
          ATS {template.atsRating ?? 95}%
        </span>
      </div>
    </div>
  );
}

interface TemplatesPanelProps {
  embedded?: boolean;
}

export function TemplatesPanel({ embedded = false }: TemplatesPanelProps) {
  const [templates, setTemplates] = useState<TemplateConfig[]>(
    () => cachedTemplatesList || BUILTIN_TEMPLATES
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const set = new Set(["all", ...templates.map((t) => (t.category || "Modern").toLowerCase())]);
    return Array.from(set);
  }, [templates]);

  useEffect(() => {
    if (cachedTemplatesList) return;
    let isCancelled = false;

    fetch("/api/templates")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isCancelled || !data?.templates || !Array.isArray(data.templates)) return;
        cachedTemplatesList = data.templates;
        setTemplates(data.templates);
      })
      .catch((err) => {
        console.warn("Could not load published dynamic templates:", err);
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const filteredTemplates = useMemo(() => {
    return templates.filter((tmpl) => {
      const matchesCategory =
        selectedCategory === "all" || tmpl.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        tmpl.name.toLowerCase().includes(q) ||
        tmpl.description.toLowerCase().includes(q) ||
        (tmpl.tags && tmpl.tags.some((tag) => tag.toLowerCase().includes(q)));
      return matchesCategory && matchesSearch;
    });
  }, [templates, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      {embedded ? (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
              <LayoutTemplate className="w-6 h-6 text-cyan-400" />
              <span>ATS-Verified Templates</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-sky-500/20 font-semibold">
                {templates.length}
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Workday, Greenhouse &amp; Taleo verified layouts with watermark-free vector PDF &amp; DOCX export.
            </p>
          </div>
        </div>
      ) : (
        <div className="relative rounded-3xl p-6 sm:p-10 border border-white/[0.08] bg-card/60 backdrop-blur-xl overflow-hidden space-y-4 text-center max-w-4xl mx-auto shadow-2xl shadow-black/40">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-gradient-to-r from-sky-500/15 to-blue-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>100% Workday, Greenhouse &amp; Taleo Verified</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-[-0.03em] leading-tight">
            ATS-Engineered Resume Templates
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every template is meticulously crafted to ensure single-column parser stream compliance, high scanability, and zero watermark restrictions.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 text-foreground/80 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Standard A4 Margins
            </span>
            <span className="flex items-center gap-1.5 text-foreground/80 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              Zero Nested Graphics
            </span>
            <span className="flex items-center gap-1.5 text-foreground/80 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Vector PDF Export
            </span>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card/80 p-3.5 sm:p-4 rounded-2xl border border-white/[0.08] shadow-lg shadow-black/20">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-white/[0.10] text-white border border-white/[0.14] shadow-sm"
                    : "bg-card/80 border border-white/[0.08] text-muted-foreground hover:text-foreground hover:bg-white/[0.05]"
                }`}
              >
                {cat === "all" ? "All Templates" : cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, role, skill..."
            className="pl-10 h-10 text-xs bg-background/90 border-white/[0.08] text-foreground rounded-xl focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/30"
          />
        </div>
      </div>

      {/* Templates Grid — Instant render with zero spinner */}
      {filteredTemplates.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground space-y-4 rounded-3xl border border-white/[0.06] bg-card/40 p-8">
          <p className="text-base font-bold text-foreground">No templates match your search criteria.</p>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search query or reset the category filters.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="text-xs bg-card border-white/[0.1] text-foreground hover:bg-white/[0.06] rounded-xl font-semibold"
          >
            Reset All Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((tmpl) => {
            const atsRating = tmpl.atsRating ?? 95;
            return (
              <div
                key={tmpl.id}
                className="group rounded-2xl bg-card border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-200 overflow-hidden shadow-xl shadow-black/30 flex flex-col justify-between hover:shadow-cyan-500/5 hover:-translate-y-1"
              >
                {/* Realistic A4 Document Canvas Preview */}
                <div className="h-56 bg-slate-950/80 p-4 border-b border-white/[0.06] relative overflow-hidden flex items-center justify-center">
                  <MiniTemplatePreview template={tmpl} />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <Link href={`/onboarding?template=${tmpl.id}`} className="w-full">
                      <Button
                        type="button"
                        className="w-full h-10 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-lg shadow-sky-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Use This Template</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Template Card Details */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400">
                        {tmpl.category}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        {atsRating}% ATS
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-foreground group-hover:text-cyan-300 transition-colors">
                      {tmpl.name}
                    </h3>

                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {tmpl.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  <Link href={`/onboarding?template=${tmpl.id}`} className="block pt-2">
                    <Button
                      type="button"
                      className="w-full h-9 text-xs bg-white/[0.06] hover:bg-sky-500 hover:text-slate-950 text-foreground font-bold rounded-xl transition-all border border-white/[0.08] hover:border-transparent flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Select Template</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
