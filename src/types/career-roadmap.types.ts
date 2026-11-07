export type RoadmapDifficulty = "Beginner Friendly" | "Intermediate" | "Challenging";
export type RoadmapCategory = "Frontend" | "Backend" | "Full Stack" | "Programming" | "Data" | "DevOps";
export type ResourceType = "doc" | "video" | "course" | "cheatsheet" | "roadmap";

export interface RoadmapResource {
  title: string;
  url: string;
  type: ResourceType;
  isFree?: boolean;
}

export interface RoadmapTopic {
  id: string; // unique, e.g. "fe-html-semantic"
  title: string;
  description: string;
  estimatedHours: number;
  keyConcepts: string[];
  resources: RoadmapResource[];
}

export interface RoadmapProject {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  keyFeatures: string[];
  techStack: string[];
  resumeTip: string;
}

export interface RoadmapPhase {
  id: string; // e.g. "phase-1"
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string; // e.g. "4 - 6 Weeks"
  description: string;
  topics: RoadmapTopic[];
  projects: RoadmapProject[];
}

export interface JobPrepItem {
  id: string;
  category: "Resume & Portfolio" | "Technical Interview" | "DSA & Coding" | "System Design" | "Behavioral & Outreach";
  title: string;
  description: string;
  actionableTip: string;
}

export interface CareerRoadmap {
  id: string; // e.g. "frontend-developer"
  title: string;
  slug: string;
  tagline: string;
  overview: string;
  iconName: string; // Lucide icon name, e.g. "Layout", "Server", "Layers", "Coffee", "Terminal", "BarChart3", "Cloud"
  category: RoadmapCategory;
  difficulty: RoadmapDifficulty;
  estimatedDuration: string; // e.g. "6 - 8 Months"
  averageSalary: {
    india: string; // e.g. "₹6 - ₹18 LPA"
    us: string; // e.g. "$85,000 - $145,000"
  };
  targetRoles: string[];
  requiredSkills: {
    category: string;
    skills: string[];
  }[];
  phases: RoadmapPhase[];
  jobPrepChecklist: JobPrepItem[];
}

export interface UserRoadmapProgress {
  careerPath: string;
  completedTasks: string[]; // Set of topic IDs and project IDs
  lastActivePhase?: string;
  updatedAt: string;
}

export interface CareerProgressStats {
  totalTasks: number;
  completedTasksCount: number;
  completionPercentage: number;
  remainingTasksCount: number;
  phaseProgress: {
    phaseId: string;
    total: number;
    completed: number;
    percentage: number;
  }[];
  isCompleted: boolean;
}

