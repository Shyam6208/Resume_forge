"use client";

import { useResumeStore } from "@/store/resume.store";
import { useUIStore } from "@/store/ui.store";
import { SECTION_CONFIG } from "@/config/sections.config";
import { isSectionEmpty } from "@/utils/section-checker";
import type { SectionKey } from "@/types/resume.types";
import {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Wrench,
  Award,
  Trophy,
  Globe,
  Heart,
  HeartHandshake,
  BookText,
  Users,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const ICON_MAP: Record<string, React.ElementType> = {
  User,
  FileText,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Wrench,
  Award,
  Trophy,
  Globe,
  Heart,
  HeartHandshake,
  BookText,
  Users,
};

export function EditorSidebar() {
  const currentResume = useResumeStore((s) => s.currentResume);
  const addSection = useResumeStore((s) => s.addSection);
  const removeSection = useResumeStore((s) => s.removeSection);
  const updateSectionOrder = useResumeStore((s) => s.updateSectionOrder);
  const activeSection = useUIStore((s) => s.activeSection);
  const setActiveSection = useUIStore((s) => s.setActiveSection);

  const sectionOrder = currentResume?.sectionOrder || [];
  const resumeData = currentResume?.data;
  const allSectionKeys = Object.keys(SECTION_CONFIG) as SectionKey[];

  // Display all sections: added sections first in order, followed by optional unadded sections
  const displaySections = [
    ...sectionOrder,
    ...allSectionKeys.filter((key) => !sectionOrder.includes(key)),
  ];

  // Unused optional sections available to add via dropdown shortcut
  const availableToAdd = allSectionKeys.filter(
    (key) => !sectionOrder.includes(key)
  );

  // Completion progress across active sections
  const activeKnownSections = sectionOrder.filter((key) => Boolean(SECTION_CONFIG[key]));
  const completedCount = activeKnownSections.filter(
    (key) => resumeData && !isSectionEmpty[key](resumeData)
  ).length;
  const completionPercent =
    activeKnownSections.length > 0
      ? Math.round((completedCount / activeKnownSections.length) * 100)
      : 0;

  const handleSectionSelect = (sectionKey: SectionKey) => {
    if (!sectionOrder.includes(sectionKey)) {
      addSection(sectionKey);
    }
    setActiveSection(sectionKey);
  };

  const handleMoveSection = (
    e: React.MouseEvent,
    index: number,
    direction: -1 | 1
  ) => {
    e.stopPropagation();
    e.preventDefault();
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= sectionOrder.length) return;
    const nextOrder = [...sectionOrder];
    const [moved] = nextOrder.splice(index, 1);
    nextOrder.splice(targetIndex, 0, moved);
    updateSectionOrder(nextOrder);
  };

  const handleRemoveSection = (e: React.MouseEvent, sectionKey: SectionKey) => {
    e.stopPropagation();
    e.preventDefault();
    removeSection(sectionKey);
    if (activeSection === sectionKey) {
      const remaining = sectionOrder.filter((s) => s !== sectionKey);
      setActiveSection(remaining[0] || "personalInfo");
    }
  };

  return (
    <div className="w-full bg-[#090D16] border-r border-white/[0.08] flex flex-col h-full text-slate-300">
      <div className="p-3.5 border-b border-white/[0.08] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[11px] font-bold text-white uppercase tracking-wider">
            Resume Sections
          </h3>
          <span className="text-[10px] font-mono text-slate-400">
            {completedCount}/{activeKnownSections.length}
          </span>
        </div>
        <div
          className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden"
          title={`${completedCount} of ${activeKnownSections.length} sections completed`}
        >
          <div
            className="h-full rounded-full bg-sky-400 transition-all duration-300"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-500">
          {completedCount} of {activeKnownSections.length} sections completed
        </p>
      </div>

      {/* Scrollable Section List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {displaySections.map((sectionKey) => {
          const config = SECTION_CONFIG[sectionKey];
          if (!config) return null;

          const IconComponent = ICON_MAP[config.iconName] || FileText;
          const isActive = activeSection === sectionKey;
          const isAdded = sectionOrder.includes(sectionKey);
          const addedIndex = isAdded ? sectionOrder.indexOf(sectionKey) : -1;
          const isEmpty = resumeData ? isSectionEmpty[sectionKey](resumeData) : true;

          return (
            <div
              key={sectionKey}
              className={`group relative flex items-center justify-between px-3 py-2 min-h-[40px] rounded-xl cursor-pointer text-xs transition-all border ${
                isActive
                  ? "bg-sky-500/10 border-sky-500/25 text-sky-300 font-semibold shadow-sm"
                  : isAdded
                  ? "border-transparent hover:bg-white/[0.05] text-slate-300 hover:text-white"
                  : "border-transparent hover:bg-white/[0.03] text-slate-500 hover:text-slate-400"
              }`}
              onClick={() => handleSectionSelect(sectionKey)}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-sky-400"
                />
              )}

              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                <span className="truncate">{config.label}</span>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {/* Section Reorder Controls (active added sections) */}
                {isAdded && (
                  <div className="flex items-center opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                    {addedIndex > 0 && (
                      <button
                        type="button"
                        onClick={(e) => handleMoveSection(e, addedIndex, -1)}
                        className="p-0.5 text-slate-500 hover:text-sky-300 transition-colors rounded"
                        title={`Move ${config.label} up`}
                        aria-label={`Move ${config.label} up`}
                      >
                        <ChevronUp className="w-3 h-3" />
                      </button>
                    )}
                    {addedIndex < sectionOrder.length - 1 && (
                      <button
                        type="button"
                        onClick={(e) => handleMoveSection(e, addedIndex, 1)}
                        className="p-0.5 text-slate-500 hover:text-sky-300 transition-colors rounded"
                        title={`Move ${config.label} down`}
                        aria-label={`Move ${config.label} down`}
                      >
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}

                {/* Completion Status Dot */}
                <div
                  className={`w-2 h-2 rounded-full ${
                    !isAdded
                      ? "bg-slate-700"
                      : isEmpty
                      ? "bg-slate-600"
                      : "bg-emerald-400"
                  }`}
                  title={
                    !isAdded
                      ? "Click to add section"
                      : isEmpty
                      ? "Section empty"
                      : "Section completed"
                  }
                />

                {/* Remove optional section button */}
                {config.optional && isAdded && sectionKey !== "personalInfo" && (
                  <button
                    type="button"
                    onClick={(e) => handleRemoveSection(e, sectionKey)}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition-all p-0.5"
                    title="Remove section"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Optional Section Button */}
      {availableToAdd.length > 0 && (
        <div className="p-3 border-t border-white/[0.08]">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full h-8.5 text-xs bg-white/[0.05] border-white/[0.08] text-slate-300 hover:text-white hover:bg-white/[0.1] flex items-center justify-center gap-1.5 rounded-xl font-medium transition-all"
                />
              }
            >
              <Plus className="w-3.5 h-3.5 text-sky-400" />
              <span>Add Optional Section</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52 bg-[#090D16]/95 border-white/[0.08] backdrop-blur-2xl text-slate-200 p-1.5 rounded-2xl shadow-2xl">
              {availableToAdd.map((key) => {
                const config = SECTION_CONFIG[key];
                return (
                  <DropdownMenuItem
                    key={key}
                    onClick={() => addSection(key)}
                    className="text-xs cursor-pointer hover:bg-white/[0.06] focus:bg-white/[0.06] rounded-xl px-2.5 py-2 text-slate-200 hover:text-white transition-colors"
                  >
                    + {config.label}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}
    </div>
  );
}
