import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, Database, FileText } from "lucide-react";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";

export const metadata: Metadata = {
  title: "Privacy Policy | ResumeForge",
  description:
    "How ResumeForge handles resume data, AI processing, authentication, and exports.",
};

const SECTIONS = [
  {
    icon: Database,
    title: "1. Information You Provide",
    body: "When you build or import a resume on ResumeForge, the personal details, career history, skills, and project descriptions you enter are stored in your encrypted account workspace or your browser session (for guest mode) solely to render previews, calculate ATS insights, and export documents.",
  },
  {
    icon: ShieldCheck,
    title: "2. AI Features & Job Description Processing",
    body: "When you run optional AI features such as Auto-Tailor, Cover Letter generation, AI Coach, or Mock Interview practice, the relevant resume text and pasted job description are transmitted securely to generate tailored feedback and edits. ResumeForge does not sell candidate resume data to third-party data brokers or recruiters.",
  },
  {
    icon: Lock,
    title: "3. Authentication, Sessions & Security",
    body: "Account sign-in and OAuth sessions use secure HTTP cookies managed through Supabase Authentication. Essential session cookies keep you signed in and protect private drafts, while public portfolio links (/r/your-slug) remain private unless you explicitly publish them.",
  },
  {
    icon: FileText,
    title: "4. Your Exports & Control",
    body: "You retain full ownership of every PDF, DOCX, and plain-text resume exported from ResumeForge. You can update, unpublish, or permanently delete your resumes from your Dashboard at any time.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#06090F] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#090D16]/90 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <BrandLogoIcon size={28} className="w-7 h-7 rounded-lg" />
            <span className="font-bold text-sm text-white tracking-tight">ResumeForge</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="space-y-3 border-b border-white/[0.08] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trust & Privacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Effective Date: November 2026 • ResumeForge is committed to transparent, minimal data
            handling so you stay in complete control of your career history.
          </p>
        </div>

        <div className="grid gap-5">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.title}
                className="p-6 rounded-2xl bg-[#0B101B] border border-white/[0.08] space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-base font-bold text-white">{section.title}</h2>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{section.body}</p>
              </section>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>Questions? Contact support via your Dashboard profile settings.</span>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="text-sky-400 hover:text-sky-300 font-medium">
              Terms of Service
            </Link>
            <Link href="/dashboard" className="text-slate-300 hover:text-white font-medium">
              Open Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
