"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { CareerRoadmap } from "@/types/career-roadmap.types";
import { CAREER_ROADMAPS, getRoadmapById } from "@/data/career-roadmaps";
import { useCareerProgress } from "@/hooks/useCareerProgress";
import { useAuth } from "@/hooks/useAuth";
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
  Trophy,
} from "lucide-react";

const LOCAL_STORAGE_PREFIX = "resumeforge_roadmap_progress_";

function countRoadmapTotalTasks(rm: CareerRoadmap): number {
  let count = rm.jobPrepChecklist.length;
  rm.phases.forEach((p) => {
    count += p.topics.length + p.projects.length;
  });
  return count;
}

export function CareerRoadmapDashboard() {
  const searchParams = useSearchParams();
  const initialPath = searchParams.get("path") || "frontend-developer";
  const { user } = useAuth();

  const [activeRoadmap, setActiveRoadmap] = useState<CareerRoadmap>(() => {
    return getRoadmapById(initialPath) || CAREER_ROADMAPS[0];
  });

  const [viewMode, setViewMode] = useState<"detail" | "browse">("detail");
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [serverProgressByPath, setServerProgressByPath] = useState<Record<string, string[]>>({});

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

  // Fetch all paths progress from server once if authenticated
  useEffect(() => {
    if (!user) return;
    let isCancelled = false;

    fetch("/api/career-roadmap")
      .then((res) => res.json())
      .then((data) => {
        if (isCancelled) return;
        if (data.success && Array.isArray(data.progress)) {
          const map: Record<string, string[]> = {};
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data.progress.forEach((row: any) => {
            if (row?.career_path && Array.isArray(row.completed_tasks)) {
              map[row.career_path] = row.completed_tasks;
            }
          });
          setServerProgressByPath(map);
        }
      })
      .catch(() => {});

    return () => {
      isCancelled = true;
    };
  }, [user]);

  // Compute live progress map across all 7 roadmaps
  const userProgressMap = useMemo(() => {
    const map: Record<string, { total: number; completed: number; percentage: number }> = {};
    const uid = user?.id || "guest";

    CAREER_ROADMAPS.forEach((rm) => {
      const total = countRoadmapTotalTasks(rm);
      if (rm.id === activeRoadmap.id) {
        map[rm.id] = {
          total,
          completed: stats.completedTasksCount,
          percentage: stats.completionPercentage,
        };
        return;
      }

      let localTasks: string[] = [];
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem(`${LOCAL_STORAGE_PREFIX}${uid}_${rm.id}`);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) localTasks = parsed;
          }
        } catch {
          // ignore
        }
      }

      const serverTasks = serverProgressByPath[rm.id] || [];
      const mergedSet = new Set([...localTasks, ...serverTasks]);
      const completed = Math.min(total, mergedSet.size);
      const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
      map[rm.id] = { total, completed, percentage };
    });

    return map;
  }, [user?.id, activeRoadmap.id, stats.completedTasksCount, stats.completionPercentage, serverProgressByPath]);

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
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Completion Badge if 100% finished */}
          {stats.isCompleted && (
            <button
              type="button"
              onClick={() => setShowCompletionModal(true)}
              className="flex items-center gap-1.5 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 transition-all"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>100% Complete</span>
            </button>
          )}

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
                <span>{user ? "Auto-saved" : "Saved locally"}</span>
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
                  ? "bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-violet-500/20 text-cyan-300 border border-cyan-500/30 shadow-xs"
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
                  ? "bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-violet-500/20 text-cyan-300 border border-cyan-500/30 shadow-xs"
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
            userProgressMap={userProgressMap}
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
