import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileCheck2, Scale, Sparkles, AlertCircle } from "lucide-react";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";

export const metadata: Metadata = {
  title: "Terms of Service | ResumeForge",
  description:
    "Terms governing your use of ResumeForge resume builder, ATS tools, and portfolio hosting.",
};

const TERMS = [
  {
    icon: FileCheck2,
    title: "1. Acceptable Use & Content Ownership",
    body: "You retain 100% ownership of the resumes, cover letters, and portfolio pages you author in ResumeForge. You are responsible for verifying the factual accuracy of all dates, credentials, and achievements exported or shared.",
  },
  {
    icon: Sparkles,
    title: "2. AI-Assisted Suggestions",
    body: "ResumeForge provides AI writing suggestions, keyword analysis, interview prep prompts, and salary estimates as decision-support tools. Hiring decisions rest solely with prospective employers, and generated text should always be reviewed before submission.",
  },
  {
    icon: Scale,
    title: "3. Public Portfolios & Shared Links",
    body: "When you choose to publish a public resume portfolio (/r/your-slug), anyone with the link or QR code may view that portfolio until you switch it back to private or delete it.",
  },
  {
    icon: AlertCircle,
    title: "4. Service Availability",
    body: "ResumeForge is provided free of paywalls on an 'as-is' basis. While we maintain high availability and data integrity, please keep exported PDF or DOCX copies of important resumes for your records.",
  },
];

export default function TermsOfServicePage() {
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
            <Scale className="w-3.5 h-3.5" />
            <span>Terms & Guidelines</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Terms of Service
          </h1>
          <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
            Effective Date: November 2026 • Clear guidelines covering content ownership, AI
            assistance, public portfolios, and responsible use of ResumeForge.
          </p>
        </div>

        <div className="grid gap-5">
          {TERMS.map((item) => {
            const Icon = item.icon;
            return (
              <section
                key={item.title}
                className="p-6 rounded-2xl bg-[#0B101B] border border-white/[0.08] space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-base font-bold text-white">{item.title}</h2>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{item.body}</p>
              </section>
            );
          })}
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>Thank you for building with ResumeForge.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="text-sky-400 hover:text-sky-300 font-medium">
              Privacy Policy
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
