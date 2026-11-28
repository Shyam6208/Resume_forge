"use client";

import { useState, useMemo } from "react";
import type { CareerRoadmap, RoadmapCategory } from "@/types/career-roadmap.types";
import {
  Layout,
  Server,
  Layers,
  Coffee,
  Terminal,
  BarChart3,
  Cloud,
  Search,
  Clock,
  ArrowRight,
  TrendingUp,
  Filter,
} from "lucide-react";

interface CareerPathSelectorProps {
  roadmaps: CareerRoadmap[];
  selectedRoadmapId: string;
  onSelectRoadmap: (roadmap: CareerRoadmap) => void;
  userProgressMap?: Record<string, { total: number; completed: number; percentage: number }>;
}

const CATEGORIES: { label: string; value: RoadmapCategory | "all" }[] = [
  { label: "All Paths", value: "all" },
  { label: "Frontend", value: "Frontend" },
  { label: "Backend", value: "Backend" },
  { label: "Full Stack", value: "Full Stack" },
  { label: "Programming", value: "Programming" },
  { label: "Data", value: "Data" },
  { label: "DevOps", value: "DevOps" },
];

function RoadmapIconRenderer({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Layout":
      return <Layout className={className} />;
    case "Server":
      return <Server className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Coffee":
      return <Coffee className={className} />;
    case "Terminal":
      return <Terminal className={className} />;
    case "BarChart3":
      return <BarChart3 className={className} />;
    case "Cloud":
      return <Cloud className={className} />;
    default:
      return <Layout className={className} />;
  }
}

export function CareerPathSelector({
  roadmaps,
  selectedRoadmapId,
  onSelectRoadmap,
  userProgressMap = {},
}: CareerPathSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<RoadmapCategory | "all">("all");

  const filteredRoadmaps = useMemo(() => {
    return roadmaps.filter((rm) => {
      const matchesCategory =
        selectedCategory === "all" || rm.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory;

      const matchesSearch =
        rm.title.toLowerCase().includes(q) ||
        rm.tagline.toLowerCase().includes(q) ||
        rm.overview.toLowerCase().includes(q) ||
        rm.requiredSkills.some((cat) =>
          cat.skills.some((s) => s.toLowerCase().includes(q))
        ) ||
        rm.targetRoles.some((r) => r.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [roadmaps, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header and Search Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search career paths, skills (e.g. React, Python, K8s)..."
            className="w-full pl-10 pr-4 h-11 bg-card/90 border border-white/[0.08] rounded-xl text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-xs"
                    : "text-muted-foreground hover:text-foreground bg-card/60 border border-white/[0.05] hover:bg-white/[0.04]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Career Paths */}
      {filteredRoadmaps.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-card border border-white/[0.06] space-y-3">
          <Filter className="w-8 h-8 text-muted-foreground mx-auto" />
          <p className="text-sm font-semibold text-foreground">No career roadmaps found</p>
          <p className="text-xs text-muted-foreground">
            Try adjusting your search keywords or clearing the category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white/[0.06] hover:bg-white/[0.1] text-foreground transition-all"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredRoadmaps.map((rm) => {
            const isSelected = rm.id === selectedRoadmapId;
            const progress = userProgressMap[rm.id];
            const hasProgress = progress && progress.completed > 0;

            return (
              <div
                key={rm.id}
                onClick={() => onSelectRoadmap(rm)}
                className={`group cursor-pointer rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between relative overflow-hidden ${
                  isSelected
                    ? "bg-gradient-to-b from-card via-card to-cyan-500/[0.06] border-cyan-500/50 shadow-lg shadow-cyan-500/10 ring-1 ring-cyan-500/30"
                    : "bg-card/80 hover:bg-card border-white/[0.08] hover:border-violet-400/35 hover:shadow-md"
                }`}
              >
                {/* Active Selection Glow Pill */}
                {isSelected && (
                  <div className="absolute top-0 right-0 px-3 py-1 bg-gradient-to-l from-cyan-500 via-blue-600 to-violet-600 text-white font-black text-[10px] uppercase tracking-wider rounded-bl-xl shadow-xs">
                    Viewing Active
                  </div>
                )}

                <div className="space-y-4">
                  {/* Top Row: Icon + Badges */}
                  <div className="flex items-start justify-between">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                        isSelected
                          ? "bg-gradient-to-tr from-cyan-500/25 via-blue-500/20 to-violet-500/25 border border-cyan-500/40 text-cyan-300"
                          : "bg-white/[0.05] border border-white/[0.08] text-foreground group-hover:text-cyan-400"
                      }`}
                    >
                      <RoadmapIconRenderer name={rm.iconName} className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/[0.06] text-muted-foreground border border-white/[0.06]">
                        {rm.difficulty}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-cyan-300 transition-colors">
                      {rm.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                      {rm.tagline}
                    </p>
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {rm.requiredSkills[0]?.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] text-foreground/80 border border-white/[0.05]"
                      >
                        {skill}
                      </span>
                    ))}
                    {rm.requiredSkills[1]?.skills.slice(0, 2).map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] text-foreground/80 border border-white/[0.05]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Stats & CTA */}
                <div className="pt-5 mt-4 border-t border-white/[0.06] space-y-3">
                  {/* Duration and Salary */}
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{rm.estimatedDuration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-medium text-emerald-400">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>{rm.averageSalary.india}</span>
                    </div>
                  </div>

                  {/* Progress Bar (if exists) */}
                  {hasProgress && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-semibold">
                        <span className="text-cyan-400">Progress</span>
                        <span className="text-foreground">{progress.percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 rounded-full transition-all duration-300"
                          style={{ width: `${progress.percentage}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <button
                    type="button"
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/25"
                        : "bg-white/[0.05] hover:bg-cyan-500/15 hover:border-violet-400/35 border border-white/[0.08] text-foreground hover:text-cyan-300"
                    }`}
                  >
                    <span>{hasProgress ? "Continue Learning" : "Explore Roadmap"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
