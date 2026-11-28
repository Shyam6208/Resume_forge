"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TEMPLATES, TemplateConfig } from "@/config/templates.config";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

function MiniTemplateCanvas({ template }: { template: TemplateConfig }) {
  const cat = template.category?.toLowerCase() || "minimal";

  // Tech & Developer dark header style
  if (cat === "developer" || template.id === "dev-template") {
    return (
      <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-lg flex flex-col text-neutral-900 transform group-hover:scale-[1.03] transition-transform duration-300">
        <div className="bg-slate-900 px-3.5 py-2.5 text-white space-y-1">
          <div className="text-[9px] font-black tracking-wide">ALEX MORGAN</div>
          <div className="text-[7px] text-cyan-300 font-mono">Full Stack Engineer • github.com/alex</div>
        </div>
        <div className="p-3.5 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="h-1.5 w-1/3 bg-slate-800 rounded" />
            <div className="h-1 w-full bg-slate-200 rounded" />
            <div className="h-1 w-11/12 bg-slate-200 rounded" />
            <div className="h-1 w-4/5 bg-slate-200 rounded" />
          </div>
          <div className="flex gap-1 pt-1">
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[7px] font-bold text-cyan-800 rounded">React</span>
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[7px] font-bold text-cyan-800 rounded">Node.js</span>
            <span className="px-1.5 py-0.5 bg-cyan-50 text-[7px] font-bold text-cyan-800 rounded">AWS</span>
          </div>
        </div>
      </div>
    );
  }

  // Modern Sidebar two-column split layout
  if (cat === "modern" || template.id === "modern-pro") {
    return (
      <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-lg grid grid-cols-12 text-neutral-900 transform group-hover:scale-[1.03] transition-transform duration-300">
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
            <div className="text-[8px] font-black text-slate-900">PRIYA MENON</div>
            <div className="h-1 w-full bg-slate-200 rounded" />
            <div className="h-1 w-5/6 bg-slate-200 rounded" />
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-1/2 bg-slate-700 rounded" />
            <div className="h-1 w-full bg-slate-200 rounded" />
            <div className="h-1 w-11/12 bg-slate-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  // Corporate Executive formal border top style
  if (cat === "corporate" || template.id === "corporate-pro") {
    return (
      <div className="w-full h-full bg-white rounded-lg p-3.5 shadow-lg flex flex-col justify-between text-neutral-900 border-t-4 border-indigo-900 transform group-hover:scale-[1.03] transition-transform duration-300">
        <div className="text-center border-b border-slate-200 pb-2 space-y-1">
          <div className="text-[9px] font-black tracking-widest text-indigo-950">RAHUL SHARMA</div>
          <div className="h-1 w-2/3 mx-auto bg-slate-400 rounded" />
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 w-1/3 bg-indigo-900/80 rounded" />
          <div className="h-1 w-full bg-slate-200 rounded" />
          <div className="h-1 w-5/6 bg-slate-200 rounded" />
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-1/4 bg-indigo-900/80 rounded" />
          <div className="h-1 w-full bg-slate-200 rounded" />
        </div>
      </div>
    );
  }

  // Fresher & Student education-first structured layout
  if (cat === "fresher" || template.id === "fresher-basic") {
    return (
      <div className="w-full h-full bg-white rounded-lg p-3.5 shadow-lg flex flex-col justify-between text-neutral-900 border-l-4 border-emerald-600 transform group-hover:scale-[1.03] transition-transform duration-300">
        <div className="flex items-start justify-between border-b border-slate-200 pb-2">
          <div>
            <div className="text-[9px] font-black tracking-tight text-slate-900">ANANYA ROY</div>
            <div className="text-[7px] font-semibold text-emerald-700">B.Tech CS &apos;26 • GPA 9.2</div>
          </div>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[6px] font-bold text-emerald-800 rounded">
            NEW GRAD
          </span>
        </div>

        <div className="space-y-1">
          <div className="text-[7px] font-extrabold uppercase tracking-wider text-emerald-700">
            Academic Projects
          </div>
          <div className="h-1.5 w-4/5 bg-slate-800/80 rounded" />
          <div className="h-1 w-full bg-slate-200 rounded" />
          <div className="h-1 w-5/6 bg-slate-200 rounded" />
        </div>

        <div className="flex flex-wrap gap-1 pt-1 border-t border-slate-100">
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">Java</span>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">Python</span>
          <span className="px-1.5 py-0.5 bg-emerald-50 text-[7px] font-bold text-emerald-800 rounded">DSA</span>
        </div>
      </div>
    );
  }

  // Minimalist White ultra-clean classic single-column typography
  return (
    <div className="w-full h-full bg-white rounded-lg p-4 shadow-lg flex flex-col justify-between text-neutral-900 transform group-hover:scale-[1.03] transition-transform duration-300">
      <div className="space-y-1 border-b border-neutral-300 pb-2">
        <div className="text-[9px] font-black tracking-tight text-neutral-900">DAVID KIM</div>
        <div className="text-[7px] text-neutral-500 font-medium">Staff Product Designer • Seattle</div>
      </div>

      <div className="space-y-1.5 py-1">
        <div className="h-1.5 w-1/3 bg-neutral-800 rounded" />
        <div className="space-y-1">
          <div className="h-1.5 w-full bg-neutral-200 rounded" />
          <div className="h-1.5 w-11/12 bg-neutral-200 rounded" />
          <div className="h-1.5 w-3/4 bg-neutral-200 rounded" />
        </div>
      </div>

      <div className="space-y-1 pt-1 border-t border-neutral-100">
        <div className="h-1.5 w-1/4 bg-neutral-700 rounded" />
        <div className="h-1 w-5/6 bg-neutral-200 rounded" />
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
    <section id="templates" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tested Layouts</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-[-0.025em]">
            Architected for recruiters &amp; ATS parsers alike.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            No unreadable tables, nested graphics, or broken fonts. Every template compiles into searchable A4 text streams.
          </p>
        </div>

        <Link href="/templates">
          <Button
            type="button"
            variant="outline"
            className="h-11 px-6 text-xs bg-card border-white/[0.1] text-foreground hover:bg-white/[0.08] hover:border-sky-500/30 flex items-center gap-2 rounded-xl transition-all font-bold cursor-pointer"
          >
            <span>Browse All Templates ({templates.length})</span>
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
          </Button>
        </Link>
      </div>

      {/* Category Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              selectedCat === cat.id
                ? "bg-white/[0.10] text-white border border-white/[0.14] shadow-sm"
                : "bg-card/70 border border-white/[0.08] text-muted-foreground hover:text-foreground hover:bg-card"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-card border border-white/[0.08] space-y-3">
          <p className="text-sm font-bold text-foreground">No templates in this category yet.</p>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSelectedCat("all")}
            className="text-xs rounded-xl"
          >
            View All Layouts
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((tmpl, idx) => (
              <motion.div
                key={tmpl.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className="group rounded-2xl bg-card border border-white/[0.08] hover:border-sky-500/30 transition-all duration-300 overflow-hidden shadow-xl shadow-black/20 flex flex-col justify-between"
              >
                {/* Distinct Document Thumbnail Preview */}
                <div className="relative h-60 bg-[#06090F] p-5 flex flex-col justify-between overflow-hidden border-b border-white/[0.06]">
                  <MiniTemplateCanvas template={tmpl} />

                  {/* Hover Quick Action Overlay */}
                  <div className="absolute inset-0 bg-background/85 backdrop-blur-sm flex flex-col items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-4">
                    <Link href={`/onboarding?template=${tmpl.id}`} className="w-full">
                      <Button
                        type="button"
                        className="w-full h-10 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-lg shadow-sky-500/20 transition-all cursor-pointer"
                      >
                        Use This Template
                      </Button>
                    </Link>
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Bypasses ATS Filters
                    </span>
                  </div>
                </div>

                {/* Template Meta */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">
                      {tmpl.category}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      ATS {tmpl.atsRating ?? 95}%
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground group-hover:text-cyan-400 transition-colors">
                    {tmpl.name}
                  </h4>
                  <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                    {tmpl.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
