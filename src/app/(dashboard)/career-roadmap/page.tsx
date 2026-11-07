import type { Metadata } from "next";
import { DashboardSidebar } from "@/components/navigation/DashboardSidebar";
import { CareerRoadmapDashboard } from "@/components/career-roadmap/CareerRoadmapDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Career Roadmap — ResumeForge",
  description: "Interactive career roadmaps, step-by-step learning phases, milestone projects, and job preparation checklists for modern developers.",
};

export default function CareerRoadmapPage() {
  return (
    <DashboardSidebar>
      <CareerRoadmapDashboard />
    </DashboardSidebar>
  );
}

