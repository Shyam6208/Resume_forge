"use client";

import Link from "next/link";
import type { CareerRoadmap, CareerProgressStats } from "@/types/career-roadmap.types";
import {
  Clock,
  TrendingUp,
  FileText,
  RotateCcw,
  Trophy,
  Briefcase,
  ChevronDown,
  Layout,
  Server,
  Layers,
  Coffee,
  Terminal,
  BarChart3,
  Cloud,
} from "lucide-react";
import { useState } from "react";

interface RoadmapHeaderProps {
  roadmap: CareerRoadmap;
  stats: CareerProgressStats;
  onResetProgress: () => void;
  onSwitchPath: () => void;
}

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

export function RoadmapHeader({
  roadmap,
  stats,
  onResetProgress,
  onSwitchPath,
}: RoadmapHeaderProps) {
  const [showFullOverview, setShowFullOverview] = useState(false);

  return (
    <div className="rounded-3xl bg-card border border-white/[0.08] p-5 sm:p-7 space-y-6 relative overflow-hidden shadow-xl">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-sky-500/[0.08] via-blue-600/[0.04] to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar: Icon, Title, and Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-sky-500/15 to-blue-500/10 border border-sky-500/25 text-cyan-300 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/10">
            <RoadmapIconRenderer name={roadmap.iconName} className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-sky-500/25">
                {roadmap.category}
              </span>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground border border-white/[0.08]">
                {roadmap.difficulty}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {roadmap.title} Roadmap
            </h1>
            <p className="text-xs sm:text-sm text-foreground/80 max-w-2xl leading-relaxed">
              {roadmap.tagline}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onSwitchPath}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white/[0.06] hover:bg-white/[0.1] text-foreground border border-white/[0.08] transition-all"
          >
            Switch Career Path
          </button>

          <Link
            href={`/onboarding?role=${encodeURIComponent(roadmap.title)}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Create Tailored Resume</span>
          </Link>
        </div>
      </div>

      {/* Career Overview Text */}
      <div className="relative z-10 pt-1 border-t border-white/[0.06]">
        <p
          className={`text-xs sm:text-sm text-muted-foreground leading-relaxed ${
            showFullOverview ? "" : "line-clamp-2"
          }`}
        >
          {roadmap.overview}
        </p>
        {roadmap.overview.length > 180 && (
          <button
            type="button"
            onClick={() => setShowFullOverview(!showFullOverview)}
            className="mt-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
          >
            <span>{showFullOverview ? "Show Less" : "Read Full Overview"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showFullOverview ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>

      {/* Target Roles Pills */}
      <div className="flex flex-wrap items-center gap-2 relative z-10">
        <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
          <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
          <span>Target Roles:</span>
        </span>
        {roadmap.targetRoles.map((role) => (
          <span
            key={role}
            className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] text-foreground/90 border border-white/[0.06]"
          >
            {role}
          </span>
        ))}
      </div>

      {/* Metrics Row: Duration, Salary, and Progress */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.06] relative z-10">
        {/* Estimated Duration */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
              Learning Duration
            </p>
            <p className="text-xs sm:text-sm font-bold text-foreground">
              {roadmap.estimatedDuration}
            </p>
          </div>
        </div>

        {/* Average Salary Range */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
              Average Salary
            </p>
            <p className="text-xs sm:text-sm font-bold text-emerald-300">
              {roadmap.averageSalary.india}{" "}
              <span className="text-[10px] text-muted-foreground font-normal">
                ({roadmap.averageSalary.us})
              </span>
            </p>
          </div>
        </div>

        {/* Progress Summary Card */}
        <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                Overall Progress
              </p>
              <p className="text-xs sm:text-sm font-bold text-foreground">
                {stats.completedTasksCount} of {stats.totalTasks} Completed
              </p>
            </div>
          </div>
          <span className="text-lg font-black text-cyan-400">
            {stats.completionPercentage}%
          </span>
        </div>
      </div>

      {/* Progress Bar & Reset Option */}
      <div className="space-y-2 pt-2 relative z-10">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-foreground">Roadmap Completion</span>
            <span className="text-muted-foreground text-[11px]">
              ({stats.remainingTasksCount} tasks remaining)
            </span>
          </div>
          {stats.completedTasksCount > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="text-[11px] text-muted-foreground hover:text-rose-400 flex items-center gap-1 transition-colors"
              title="Reset progress for this career roadmap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        <div className="w-full h-3 bg-white/[0.06] rounded-full overflow-hidden p-0.5">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-cyan-400 rounded-full transition-all duration-500 shadow-sm shadow-sky-500/20"
            style={{ width: `${stats.completionPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
