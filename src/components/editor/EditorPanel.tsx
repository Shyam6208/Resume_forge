"use client";

import { useUIStore } from "@/store/ui.store";
import { useResumeStore } from "@/store/resume.store";
import {
  PersonalInfoForm,
  SummaryForm,
  ExperienceForm,
  EducationForm,
  ProjectsForm,
  SkillsForm,
  CertificationsForm,
  AchievementsForm,
  LanguagesForm,
  InterestsForm,
  VolunteerForm,
  PublicationsForm,
  ReferencesForm,
} from "@/components/forms";
import type { SectionKey } from "@/types/resume.types";

export function EditorPanel() {
  const activeSection = useUIStore((s) => s.activeSection);
  const sectionOrder = useResumeStore((s) => s.currentResume?.sectionOrder) || [];
  // Ensure the active form is always an existing, included section
  const currentActive: SectionKey =
    activeSection && sectionOrder.includes(activeSection)
      ? activeSection
      : sectionOrder[0] || "personalInfo";

  const renderActiveForm = () => {
    switch (currentActive) {
      case "personalInfo":
        return <PersonalInfoForm />;
      case "summary":
        return <SummaryForm />;
      case "experience":
        return <ExperienceForm />;
      case "education":
        return <EducationForm />;
      case "projects":
        return <ProjectsForm />;
      case "skills":
        return <SkillsForm />;
      case "certifications":
        return <CertificationsForm />;
      case "achievements":
        return <AchievementsForm />;
      case "languages":
        return <LanguagesForm />;
      case "interests":
        return <InterestsForm />;
      case "volunteer":
        return <VolunteerForm />;
      case "publications":
        return <PublicationsForm />;
      case "references":
        return <ReferencesForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <div className="w-full h-full bg-[#0B101B] overflow-y-auto p-4 sm:p-6 text-slate-100">
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#0F1624]/80 border border-white/[0.07] rounded-2xl p-5 space-y-6 shadow-[0_12px_32px_rgba(0,0,0,0.25)]">
          {renderActiveForm()}
        </div>
      </div>
    </div>
  );
}
