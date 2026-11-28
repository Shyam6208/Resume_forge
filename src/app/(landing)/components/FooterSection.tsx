"use client";

import Link from "next/link";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";

const PRODUCT_LINKS = [
  { label: "Resume Templates", href: "/templates" },
  { label: "Free ATS Checker", href: "/ats-checker" },
  { label: "Career Roadmaps", href: "/career-roadmap" },
  { label: "Interactive Demo", href: "/editor/test" },
];

const ACCOUNT_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Job Tracker", href: "/dashboard?tab=applications" },
  { label: "Sign In", href: "/login" },
  { label: "Admin Portal", href: "/admin/login" },
];

export function FooterSection() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#090D16]/60 text-muted-foreground py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform" />
              <span className="font-black text-base text-foreground tracking-tight">
                Resume<span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">Forge</span>
              </span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Architected for modern developers and job seekers—watermark-free PDF/DOCX exports, AI job-description tailoring, live QR portfolios, and structured career roadmaps.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>100% Free &amp; Open Access</span>
            </div>
          </div>

          {/* Product Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workspace Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">
              Workspace
            </h4>
            <ul className="space-y-2 text-xs">
              {ACCOUNT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground/70">
          <p>&copy; {new Date().getFullYear()} ResumeForge. Built for career acceleration.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="#features" className="hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#how-it-works" className="hover:text-foreground transition-colors">
              Workflow
            </Link>
            <Link href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
