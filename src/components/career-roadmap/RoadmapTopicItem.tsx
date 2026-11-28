"use client";

import type { RoadmapTopic } from "@/types/career-roadmap.types";
import { Check, Clock, ExternalLink, BookOpen, Video, FileCode } from "lucide-react";

interface RoadmapTopicItemProps {
  topic: RoadmapTopic;
  isCompleted: boolean;
  onToggle: (topicId: string) => void;
}

function getResourceIcon(type: string) {
  switch (type) {
    case "video":
      return Video;
    case "cheatsheet":
      return FileCode;
    case "doc":
    case "course":
    default:
      return BookOpen;
  }
}

export function RoadmapTopicItem({
  topic,
  isCompleted,
  onToggle,
}: RoadmapTopicItemProps) {
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 ${
        isCompleted
          ? "bg-cyan-500/[0.03] border-cyan-500/25 shadow-xs"
          : "bg-card/70 hover:bg-card border-white/[0.06] hover:border-white/[0.12]"
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Interactive Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(topic.id)}
          className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 cursor-pointer ${
            isCompleted
              ? "bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] shadow-sm shadow-sky-500/20 scale-105"
              : "border-2 border-white/20 hover:border-cyan-400 bg-white/[0.04]"
          }`}
          aria-label={isCompleted ? `Mark ${topic.title} as incomplete` : `Mark ${topic.title} as completed`}
        >
          {isCompleted && <Check className="w-4 h-4 stroke-[3]" />}
        </button>

        {/* Topic Content */}
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4
              onClick={() => onToggle(topic.id)}
              className={`text-sm sm:text-base font-bold cursor-pointer transition-colors ${
                isCompleted
                  ? "line-through text-muted-foreground/80 decoration-cyan-400/50"
                  : "text-foreground hover:text-cyan-300"
              }`}
            >
              {topic.title}
            </h4>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/[0.04] text-muted-foreground border border-white/[0.06]">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span>{topic.estimatedHours} hrs</span>
              </span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            {topic.description}
          </p>

          {/* Key Concepts Pills */}
          {topic.keyConcepts && topic.keyConcepts.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {topic.keyConcepts.map((concept) => (
                <span
                  key={concept}
                  className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/[0.03] text-foreground/70 border border-white/[0.05]"
                >
                  {concept}
                </span>
              ))}
            </div>
          )}

          {/* Learning Resources & Docs Links */}
          {topic.resources && topic.resources.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60">
                Official Docs & Tutorials:
              </span>
              {topic.resources.map((res) => {
                const ResIcon = getResourceIcon(res.type);
                return (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/[0.04] hover:bg-cyan-500/10 text-foreground/80 hover:text-cyan-300 border border-white/[0.06] hover:border-sky-500/30 transition-all"
                  >
                    <ResIcon className="w-3 h-3 text-cyan-400" />
                    <span>{res.title}</span>
                    <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

