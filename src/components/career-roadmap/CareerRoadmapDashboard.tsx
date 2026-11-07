"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { CareerRoadmap } from "@/types/career-roadmap.types";
import { CAREER_ROADMAPS, getRoadmapById } from "@/data/career-roadmaps";
import { useCareerProgress } from "@/hooks/useCareerProgress";
import { RoadmapHeader } from "./RoadmapHeader";
import { RoadmapPhaseCard } from "./RoadmapPhaseCard";
import { JobPrepSection } from "./JobPrepSection";
import { CompletionModal } from "./CompletionModal";
import { CareerPathSelector } from "./CareerPathSelector";
import {
  Compass,
  Grid,
  Map,
  Sparkles,
  Cloud,
  CheckCircle2,
} from "lucide-react";

export function CareerRoadmapDashboard() {
  const searchParams = useSearchParams();
  const initialPath = searchParams.get("path") || "frontend-developer";

  const [activeRoadmap, setActiveRoadmap] = useState<CareerRoadmap>(() => {
    return getRoadmapById(initialPath) || CAREER_ROADMAPS[0];
  });

  const [viewMode, setViewMode] = useState<"detail" | "browse">("detail");
  const [showCompletionModal, setShowCompletionModal] = useState(false);

  const {
    completedTasks,
    toggleTask,
    markPhaseAll,
    resetProgress,
    stats,
    isSaving,
    hasCelebrated,
    setHasCelebrated,
  } = useCareerProgress(activeRoadmap);

  // Trigger celebration modal when 100% completed first time
  useEffect(() => {
    if (stats.isCompleted && !hasCelebrated && stats.totalTasks > 0) {
      queueMicrotask(() => {
        setShowCompletionModal(true);
        setHasCelebrated(true);
      });
    }
  }, [stats.isCompleted, hasCelebrated, stats.totalTasks, setHasCelebrated]);

  // Handle career path switch
  const handleSelectRoadmap = (rm: CareerRoadmap) => {
    setActiveRoadmap(rm);
    setViewMode("detail");
    // Update URL shallowly without full refresh
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("path", rm.id);
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
      {/* Top Breadcrumb & View Toggle Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-foreground font-medium">Career Roadmap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Compass className="w-7 h-7 text-cyan-400 shrink-0" />
            <span>Interactive Career Roadmaps</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Curated industry roadmaps with step-by-step phases, milestone projects, and job readiness checklists.
          </p>
        </div>

        {/* View Mode Toggle & Cloud Sync Status */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Sync indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-muted-foreground">
            {isSaving ? (
              <>
                <Cloud className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Saving progress...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Auto-saved</span>
              </>
            )}
          </div>

          {/* Toggle Button */}
          <div className="flex items-center p-1 rounded-xl bg-card border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setViewMode("detail")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "detail"
                  ? "bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-300 border border-cyan-500/30 shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Current Roadmap</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("browse")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "browse"
                  ? "bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-300 border border-cyan-500/30 shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>All 7 Paths</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === "browse" ? (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              Explore All Career Roadmaps
            </h2>
            <p className="text-xs text-muted-foreground">
              Select any career path to track your learning journey. Your progress is saved independently for each path.
            </p>
          </div>

          <CareerPathSelector
            roadmaps={CAREER_ROADMAPS}
            selectedRoadmapId={activeRoadmap.id}
            onSelectRoadmap={handleSelectRoadmap}
          />
        </div>
      ) : (
        <div className="space-y-8">
          {/* Roadmap Header & Progress */}
          <RoadmapHeader
            roadmap={activeRoadmap}
            stats={stats}
            onResetProgress={resetProgress}
            onSwitchPath={() => setViewMode("browse")}
          />

          {/* Required Skills Matrix Card */}
          <div className="rounded-3xl bg-card border border-white/[0.08] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                Industry Core Competencies Matrix
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {activeRoadmap.requiredSkills.map((cat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2"
                >
                  <p className="text-xs font-bold text-cyan-300">{cat.category}</p>
                  <ul className="space-y-1">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-xs text-muted-foreground flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80 shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Learning Phases */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Step-by-Step Learning Phases
                </h3>
                <p className="text-xs text-muted-foreground">
                  Check off topics as you learn. Build the milestone project after each phase to reinforce skills.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {activeRoadmap.phases.map((phase, idx) => (
                <RoadmapPhaseCard
                  key={phase.id}
                  phase={phase}
                  phaseNumber={idx + 1}
                  completedTasks={completedTasks}
                  onToggleTask={toggleTask}
                  onMarkPhaseAll={markPhaseAll}
                />
              ))}
            </div>
          </div>

          {/* Final Job Prep & Interview Readiness */}
          <JobPrepSection
            checklist={activeRoadmap.jobPrepChecklist}
            completedTasks={completedTasks}
            onToggleTask={toggleTask}
          />
        </div>
      )}

      {/* Congratulations Celebration Modal */}
      <CompletionModal
        roadmap={activeRoadmap}
        isOpen={showCompletionModal}
        onClose={() => setShowCompletionModal(false)}
      />
    </div>
  );
}
