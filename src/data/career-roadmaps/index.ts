import type { CareerRoadmap } from "@/types/career-roadmap.types";

import frontendDeveloper from "./frontend-developer.json";
import backendDeveloper from "./backend-developer.json";
import fullstackDeveloper from "./fullstack-developer.json";
import javaDeveloper from "./java-developer.json";
import pythonDeveloper from "./python-developer.json";
import dataAnalyst from "./data-analyst.json";
import devopsEngineer from "./devops-engineer.json";

export const CAREER_ROADMAPS: CareerRoadmap[] = [
  frontendDeveloper as CareerRoadmap,
  backendDeveloper as CareerRoadmap,
  fullstackDeveloper as CareerRoadmap,
  javaDeveloper as CareerRoadmap,
  pythonDeveloper as CareerRoadmap,
  dataAnalyst as CareerRoadmap,
  devopsEngineer as CareerRoadmap,
];

export function getAllRoadmaps(): CareerRoadmap[] {
  return CAREER_ROADMAPS;
}

export function getRoadmapById(id: string): CareerRoadmap | undefined {
  const cleanId = id.trim().toLowerCase();
  return CAREER_ROADMAPS.find(
    (r) => r.id.toLowerCase() === cleanId || r.slug.toLowerCase() === cleanId
  );
}

export function getRoadmapBySlug(slug: string): CareerRoadmap | undefined {
  return getRoadmapById(slug);
}

