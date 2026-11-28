import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardSidebar } from "@/components/navigation/DashboardSidebar";
import { CareerRoadmapDashboard } from "@/components/career-roadmap/CareerRoadmapDashboard";
import { Loader2 } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Career Roadmap — ResumeForge",
  description:
    "Interactive career roadmaps, step-by-step learning phases, milestone projects, and job preparation checklists for modern developers.",
};

export default function CareerRoadmapPage() {
  return (
    <DashboardSidebar>
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center min-h-[60vh]">
            <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
          </div>
        }
      >
        <CareerRoadmapDashboard />
      </Suspense>
    </DashboardSidebar>
  );
}
