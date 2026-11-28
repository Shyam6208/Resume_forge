"use client";

import Link from "next/link";

const PLATFORM_LINKS = [
  { label: "Resume Templates", href: "/templates" },
  { label: "ATS Scanner", href: "/ats-checker" },
  { label: "Career Roadmaps", href: "/career-roadmap" },
  { label: "Demo Editor", href: "/editor/test" },
];

const WORKSPACE_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Job Tracker", href: "/dashboard?tab=applications" },
  { label: "Profile Settings", href: "/dashboard?tab=profile" },
  { label: "Admin Console", href: "/admin/login" },
];

export function FooterSection() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#09090B] text-zinc-400 py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Summary */}
          <div className="md:col-span-6 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-zinc-100 text-zinc-950">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 2.25H10L12.75 5V13.75H3.5V2.25Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.5 6.75H10.5M5.5 9.25H10.5M5.5 11.75H8.25"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold tracking-tight text-zinc-100">
                ResumeForge
              </span>
            </Link>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Editorial resume authoring, deterministic ATS auditing, live QR web portfolios, and 7 structured engineering career roadmaps.
            </p>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-300">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-zinc-400 hover:text-zinc-100 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Workspace Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-wider text-zinc-300">
              Workspace
            </h4>
            <ul className="space-y-2 text-xs">
              {WORKSPACE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-zinc-400 hover:text-zinc-100 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-[family-name:var(--font-code-mono)] text-zinc-500">
          <p>&copy; {new Date().getFullYear()} ResumeForge. Watermark-free career tooling.</p>
          <div className="flex items-center gap-5">
            <Link href="#features" className="hover:text-zinc-300 transition-colors">
              Capabilities
            </Link>
            <Link href="#how-it-works" className="hover:text-zinc-300 transition-colors">
              Workflow
            </Link>
            <Link href="#faq" className="hover:text-zinc-300 transition-colors">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
