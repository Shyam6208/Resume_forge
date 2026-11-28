"use client";

import { useEffect, useState } from "react";
import { useResumeStore } from "@/store/resume.store";
import { useUIStore, type MobileTab } from "@/store/ui.store";
import { EditorToolbar } from "./EditorToolbar";
import { EditorSidebar } from "./EditorSidebar";
import { MobileSectionNav } from "./MobileSectionNav";
import { EditorPanel } from "./EditorPanel";
import { PreviewPanel } from "@/components/preview/PreviewPanel";
import { ScoreSidebar, type ScoreSidebarTab } from "@/components/score/ScoreSidebar";
import dynamic from "next/dynamic";

const ThemeCustomizer = dynamic(
  () => import("@/components/customizer/ThemeCustomizer").then((m) => m.ThemeCustomizer),
  { ssr: false }
);
const SummaryLibrary = dynamic(
  () => import("@/components/smart-library/SummaryLibrary").then((m) => m.SummaryLibrary),
  { ssr: false }
);
const BulletLibrary = dynamic(
  () => import("@/components/smart-library/BulletLibrary").then((m) => m.BulletLibrary),
  { ssr: false }
);
const ProjectLibrary = dynamic(
  () => import("@/components/smart-library/ProjectLibrary").then((m) => m.ProjectLibrary),
  { ssr: false }
);

import type { Resume } from "@/types/resume.types";
import { Edit3, Eye, BarChart3, Target, Crosshair, AlertCircle, Columns2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const WORKSPACE_TABS: { id: MobileTab; label: string; icon: React.ElementType }[] = [
  { id: "edit", label: "Edit", icon: Edit3 },
  { id: "preview", label: "Preview", icon: Eye },
  { id: "score", label: "Score", icon: BarChart3 },
  { id: "ats", label: "ATS", icon: Target },
  { id: "optimize", label: "Optimize", icon: Crosshair },
];

interface EditorClientProps {
  initialResume: Resume & { isNotFound?: boolean };
}

export function EditorClient({ initialResume }: EditorClientProps) {
  const setResume = useResumeStore((s) => s.setResume);
  const temporaryImport = useResumeStore((s) => s.temporaryImport);
  const mobileTab = useUIStore((s) => s.mobileTab);
  const setMobileTab = useUIStore((s) => s.setMobileTab);
  const [mdSplitPreview, setMdSplitPreview] = useState(false);
  const [scorePanelTab, setScorePanelTab] = useState<ScoreSidebarTab>("score");

  const handleSelectWorkspaceTab = (tab: MobileTab) => {
    setMobileTab(tab);
    if (tab === "score" || tab === "ats" || tab === "optimize") {
      setScorePanelTab(tab);
    }
  };

  const isExpiredSession = initialResume.isNotFound && (!temporaryImport || temporaryImport.id !== initialResume.id);

  useEffect(() => {
    if (isExpiredSession) return;
    
    if (temporaryImport && temporaryImport.id === initialResume.id) {
      setResume(temporaryImport);
    } else {
      setResume(initialResume);
    }
  }, [initialResume, setResume, temporaryImport, isExpiredSession]);

  if (isExpiredSession) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#06090F] text-slate-100 p-6 text-center space-y-6">
        <div className="w-16 h-16 bg-[#0F1624] border border-white/[0.08] rounded-full flex items-center justify-center text-rose-500 mb-2">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-white">Imported resume session expired</h1>
          <p className="text-slate-400 max-w-md mx-auto text-sm">
            The temporary import session for this resume is no longer available. Please import your resume again.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full sm:w-auto">
          <Link href="/dashboard">
            <Button variant="outline" className="h-11 px-6 rounded-xl border-white/[0.08] bg-[#0B101B] hover:bg-[#151E30] text-slate-300 w-full sm:w-auto">
              Back to Dashboard
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="h-11 px-6 rounded-xl bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] w-full sm:w-auto">
              Import Resume
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const isScoreFamilyTab = mobileTab === "score" || mobileTab === "ats" || mobileTab === "optimize";

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#06090F] text-slate-100">
      {/* Sticky Toolbar */}
      <EditorToolbar />

      {/* Tablet View Switcher (md to lg — enables Edit, Preview, Score, ATS, Optimize + Split toggle) */}
      <div className="hidden md:flex lg:hidden items-center justify-between px-3 h-10 bg-[#090D16] border-b border-white/[0.08] shrink-0">
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#06090F] border border-white/[0.08]">
          {WORKSPACE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectWorkspaceTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-white/[0.10] text-white border border-white/[0.14] shadow-sm"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            if (mobileTab !== "edit") {
              handleSelectWorkspaceTab("edit");
              setMdSplitPreview(true);
            } else {
              setMdSplitPreview((prev) => !prev);
            }
          }}
          aria-pressed={mobileTab === "edit" && mdSplitPreview}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
            mobileTab === "edit" && mdSplitPreview
              ? "bg-sky-500/15 text-sky-300 border border-sky-500/25 shadow-sm"
              : "bg-white/[0.04] text-slate-300 hover:text-white border border-white/[0.08]"
          }`}
          title="Toggle side-by-side Form and Live A4 Preview"
        >
          <Columns2 className={`w-3.5 h-3.5 ${mobileTab === "edit" && mdSplitPreview ? "text-sky-400" : "text-slate-400"}`} />
          <span>Split Edit + Preview</span>
        </button>
      </div>

      {/* Single-Mounted Responsive Workspace (Desktop 4-pane lg+, Tablet switcher/split md..lg, Mobile <md) */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative min-w-0">
        <div className="flex-1 flex overflow-hidden min-w-0 h-full">
          {/* Left Section Sidebar (single mount; visible on lg+ and on md when editing single-pane) */}
          <div
            className={`${
              mobileTab === "edit" && !mdSplitPreview ? "hidden md:flex" : "hidden"
            } lg:flex md:w-48 lg:w-52 shrink-0 h-full`}
          >
            <EditorSidebar />
          </div>

          {/* Center Form Panel (single mount; active across Edit tab + always on lg+) */}
          <div
            className={`${
              mobileTab === "edit" ? "flex" : "hidden"
            } lg:flex flex-col flex-1 ${
              mdSplitPreview ? "md:w-1/2 md:flex-none md:border-r md:border-white/[0.08]" : "md:flex-1"
            } lg:flex-none lg:w-[400px] xl:w-[440px] 2xl:w-[480px] shrink-0 h-full lg:border-r lg:border-white/[0.08] min-w-0`}
          >
            {/* Mobile Horizontal Section Nav Strip (below md only) */}
            <div className="md:hidden bg-[#090D16] border-b border-white/[0.08] shrink-0">
              <MobileSectionNav />
            </div>
            <div className="flex-1 min-h-0 overflow-hidden pb-14 md:pb-0">
              <EditorPanel />
            </div>
          </div>

          {/* Live A4 Preview Panel (single mount; visible on Preview tab, md split mode, and always on lg+) */}
          <div
            className={`${
              mobileTab === "preview"
                ? "flex flex-1"
                : mobileTab === "edit" && mdSplitPreview
                ? "hidden md:flex md:flex-1"
                : "hidden"
            } lg:flex lg:flex-1 h-full min-w-0 pb-14 md:pb-0`}
          >
            <PreviewPanel />
          </div>

          {/* Right Analytics & AI Coach Sidebar (single mount; synced to Score/ATS/Optimize below lg, always on lg+) */}
          <div
            className={`${
              isScoreFamilyTab ? "flex w-full" : "hidden"
            } lg:flex lg:w-auto shrink-0 h-full min-w-0 pb-14 md:pb-0`}
          >
            <ScoreSidebar
              activeTab={scorePanelTab}
              onTabChange={setScorePanelTab}
              forceExpanded={isScoreFamilyTab}
            />
          </div>
        </div>

        {/* Bottom Mobile Tab Bar (below md — 44px touch targets) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-14 sm:h-16 bg-[#090D16]/95 backdrop-blur-md border-t border-white/[0.08] flex items-center justify-around z-40 px-1 gap-0.5 pb-[env(safe-area-inset-bottom)]">
          {WORKSPACE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectWorkspaceTab(tab.id)}
                className={`flex-1 min-h-[44px] min-w-0 flex flex-col items-center justify-center gap-0.5 text-[10px] sm:text-[11px] rounded-lg transition-colors px-1 ${
                  isActive
                    ? "text-sky-300 font-semibold bg-sky-500/10 border border-sky-500/20"
                    : "text-slate-400 hover:text-white border border-transparent"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme & Layout Customizer Drawer */}
      <ThemeCustomizer />

      {/* Smart Content Library Drawers & Modals */}
      <SummaryLibrary />
      <BulletLibrary />
      <ProjectLibrary />
    </div>
  );
}
