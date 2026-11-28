"use client";

import type { RoadmapProject } from "@/types/career-roadmap.types";
import { Check, Code2, Sparkles, CheckCircle2 } from "lucide-react";

interface RoadmapProjectCardProps {
  project: RoadmapProject;
  isCompleted: boolean;
  onToggle: (projectId: string) => void;
}

export function RoadmapProjectCard({
  project,
  isCompleted,
  onToggle,
}: RoadmapProjectCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 border transition-all duration-200 relative overflow-hidden ${
        isCompleted
          ? "bg-emerald-500/[0.04] border-emerald-500/30 shadow-md"
          : "bg-gradient-to-br from-card via-card to-white/[0.02] border-white/[0.08] hover:border-violet-400/35"
      }`}
    >
      {/* Background Accent Pill */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <button
            type="button"
            onClick={() => onToggle(project.id)}
            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-1 transition-all duration-200 cursor-pointer ${
              isCompleted
                ? "bg-gradient-to-tr from-emerald-400 to-teal-400 text-slate-950 shadow-sm shadow-emerald-500/30 scale-105"
                : "border-2 border-white/20 hover:border-emerald-400 bg-white/[0.04]"
            }`}
            aria-label={isCompleted ? `Mark ${project.title} as incomplete` : `Mark ${project.title} as built`}
          >
            {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
          </button>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Phase Milestone Project
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.06] text-muted-foreground border border-white/[0.06]">
                {project.difficulty}
              </span>
            </div>

            <h4
              onClick={() => onToggle(project.id)}
              className={`text-base font-bold cursor-pointer transition-colors ${
                isCompleted
                  ? "line-through text-muted-foreground decoration-emerald-400/50"
                  : "text-foreground hover:text-emerald-300"
              }`}
            >
              {project.title}
            </h4>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] items-center justify-center text-emerald-400 shrink-0">
          <Code2 className="w-5 h-5" />
        </div>
      </div>

      {/* Key Features to Build */}
      <div className="mt-4 pt-3 border-t border-white/[0.06] space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
          Key Features to Implement:
        </p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {project.keyFeatures.map((feat, idx) => (
            <li
              key={idx}
              className="text-xs text-foreground/85 flex items-start gap-2 bg-white/[0.02] p-2 rounded-lg border border-white/[0.03]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold text-muted-foreground mr-1">
          Stack:
        </span>
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.05] text-cyan-300 border border-cyan-500/20"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Resume Tip Box */}
      {project.resumeTip && (
        <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-amber-500/[0.08] to-orange-500/[0.04] border border-amber-500/20 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-amber-300">Resume Impact Tip: </span>
            <span className="text-foreground/90">{project.resumeTip}</span>
          </div>
        </div>
      )}
    </div>
  );
}

