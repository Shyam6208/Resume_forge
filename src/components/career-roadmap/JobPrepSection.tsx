"use client";

import type { JobPrepItem } from "@/types/career-roadmap.types";
import { Check, CheckSquare, Sparkles, Lightbulb, Trophy } from "lucide-react";

interface JobPrepSectionProps {
  checklist: JobPrepItem[];
  completedTasks: string[];
  onToggleTask: (taskId: string) => void;
}

export function JobPrepSection({
  checklist,
  completedTasks,
  onToggleTask,
}: JobPrepSectionProps) {
  const total = checklist.length;
  const completed = checklist.filter((item) => completedTasks.includes(item.id)).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="rounded-3xl bg-card border border-white/[0.08] p-5 sm:p-7 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-500/15 to-blue-500/10 border border-sky-500/25 text-cyan-300 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Final Job Preparation & Interview Readiness Checklist
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Complete these critical milestones to position yourself as a top 5% candidate for hiring managers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-auto">
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-muted-foreground">Readiness</p>
            <p className="text-sm font-extrabold text-cyan-400">
              {completed}/{total} Done ({percentage}%)
            </p>
          </div>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {checklist.map((item) => {
          const isDone = completedTasks.includes(item.id);
          return (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-all ${
                isDone
                  ? "bg-cyan-500/[0.03] border-sky-500/25"
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12]"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTask(item.id)}
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-all cursor-pointer ${
                    isDone
                      ? "bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] shadow-xs"
                      : "border-2 border-white/20 hover:border-cyan-400 bg-white/[0.04]"
                  }`}
                  aria-label={isDone ? `Mark ${item.title} as incomplete` : `Mark ${item.title} as complete`}
                >
                  {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </button>

                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.05] text-cyan-300 border border-white/[0.06]">
                      {item.category}
                    </span>
                  </div>

                  <h4
                    onClick={() => onToggleTask(item.id)}
                    className={`text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                      isDone
                        ? "line-through text-muted-foreground decoration-cyan-400/50"
                        : "text-foreground hover:text-cyan-300"
                    }`}
                  >
                    {item.title}
                  </h4>

                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  {/* Actionable Tip */}
                  {item.actionableTip && (
                    <div className="pt-1.5 flex items-start gap-1.5 text-[11px] text-emerald-300/90 bg-emerald-500/[0.06] p-2 rounded-lg border border-emerald-500/15">
                      <Lightbulb className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item.actionableTip}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

