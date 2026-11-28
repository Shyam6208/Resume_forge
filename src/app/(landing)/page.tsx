import type { Metadata } from "next";
import { LandingPageClient } from "./components/LandingPageClient";

export const metadata: Metadata = {
  title: "ResumeForge — AI Resume Builder, ATS Checker & Career Roadmaps",
  description:
    "Create watermark-free ATS-optimized resumes, scan job descriptions with AI, practice live voice mock interviews, publish a QR portfolio, and master 7 curated developer career roadmaps.",
};

export default function LandingPage() {
  return <LandingPageClient />;
}
