"use client";

import { useState } from "react";
import type { RoadmapPhase } from "@/types/career-roadmap.types";
import { RoadmapTopicItem } from "./RoadmapTopicItem";
import { RoadmapProjectCard } from "./RoadmapProjectCard";
import { ChevronDown, CheckCircle, FolderGit2 } from "lucide-react";

interface RoadmapPhaseCardProps {
  phase: RoadmapPhase;
  phaseNumber: number;
  completedTasks: string[];
  onToggleTask: (taskId: string) => void;
  onMarkPhaseAll: (phaseId: string, markComplete: boolean) => void;
}

export function RoadmapPhaseCard({
  phase,
  phaseNumber,
  completedTasks,
  onToggleTask,
  onMarkPhaseAll,
}: RoadmapPhaseCardProps) {
  const [isOpen, setIsOpen] = useState(true);

  // Calculate phase progress
  const allPhaseTaskIds = [
    ...phase.topics.map((t) => t.id),
    ...phase.projects.map((p) => p.id),
  ];
  const totalCount = allPhaseTaskIds.length;
  const completedCount = allPhaseTaskIds.filter((id) =>
    completedTasks.includes(id)
  ).length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isAllCompleted = totalCount > 0 && completedCount === totalCount;

  return (
    <div
      className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
        isAllCompleted
          ? "bg-gradient-to-b from-card to-cyan-500/[0.03] border-sky-500/25 shadow-md"
          : "bg-card border-white/[0.08]"
      }`}
    >
      {/* Clickable Header Bar */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="p-5 sm:p-6 cursor-pointer hover:bg-white/[0.02] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4 select-none"
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 transition-transform ${
              isAllCompleted
                ? "bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] shadow-md shadow-sky-500/20"
                : "bg-white/[0.06] text-white border border-white/[0.08]"
            }`}
          >
            {isAllCompleted ? <CheckCircle className="w-5 h-5 stroke-[2.5]" /> : phaseNumber}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                  phase.level === "Beginner"
                    ? "bg-cyan-500/15 text-cyan-300 border-sky-500/25"
                    : phase.level === "Intermediate"
                    ? "bg-sky-500/12 text-sky-300 border-sky-500/25"
                    : "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                }`}
              >
                {phase.level}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                • {phase.duration}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              {phase.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {phase.description}
            </p>
          </div>
        </div>

        {/* Phase Progress & Controls */}
        <div className="flex items-center gap-4 shrink-0 pl-14 md:pl-0">
          <div className="text-right space-y-1 w-32 hidden sm:block">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-muted-foreground">{completedCount}/{totalCount} Done</span>
              <span className="text-cyan-400">{percentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-blue-500 rounded-full transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMarkPhaseAll(phase.id, !isAllCompleted);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              isAllCompleted
                ? "bg-white/[0.04] text-muted-foreground hover:text-white border-white/[0.08]"
                : "bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border-sky-500/25"
            }`}
          >
            {isAllCompleted ? "Unmark Phase" : "Mark All Complete"}
          </button>

          <div
            className={`w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center text-muted-foreground transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Expandable Phase Content */}
      {isOpen && (
        <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-white/[0.06] space-y-6 animate-in fade-in duration-200">
          {/* Topics Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground/80 flex items-center gap-2">
                <span>Learning Modules & Topics ({phase.topics.length})</span>
              </h4>
            </div>

            <div className="space-y-3">
              {phase.topics.map((topic) => (
                <RoadmapTopicItem
                  key={topic.id}
                  topic={topic}
                  isCompleted={completedTasks.includes(topic.id)}
                  onToggle={onToggleTask}
                />
              ))}
            </div>
          </div>

          {/* Practical Projects Section */}
          {phase.projects && phase.projects.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>Hands-On Milestone Project</span>
              </h4>

              <div className="space-y-3">
                {phase.projects.map((proj) => (
                  <RoadmapProjectCard
                    key={proj.id}
                    project={proj}
                    isCompleted={completedTasks.includes(proj.id)}
                    onToggle={onToggleTask}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

