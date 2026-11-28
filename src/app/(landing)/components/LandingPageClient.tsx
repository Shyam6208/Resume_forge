"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { UserMenu } from "@/components/navigation/UserMenu";
import { Button } from "@/components/ui/button";
import { HeroSection } from "./HeroSection";
import { StatsSection } from "./StatsSection";
import { FeaturesSection } from "./FeaturesSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { TemplatePreviews } from "./TemplatePreviews";
import { TestimonialsSection } from "./TestimonialsSection";
import { FAQSection } from "./FAQSection";
import { CTASection } from "./CTASection";
import { FooterSection } from "./FooterSection";
import { ArrowRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Capabilities", href: "#features" },
  { label: "Templates", href: "/templates" },
  { label: "ATS Checker", href: "/ats-checker" },
  { label: "Roadmaps", href: "/career-roadmap" },
  { label: "FAQ", href: "#faq" },
];

export function BrandMark() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-zinc-100 text-zinc-950 shadow-xs">
      <svg
        width="15"
        height="15"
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
        <path d="M5.5 6.75H10.5M5.5 9.25H10.5M5.5 11.75H8.25" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function LandingPageClient() {
  const { isAuthenticated, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex flex-col font-sans selection:bg-zinc-100 selection:text-zinc-950 relative overflow-x-clip">
      {/* Architectural Top Navigation */}
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
          scrolled
            ? "bg-[#09090B]/90 backdrop-blur-md border-white/[0.09]"
            : "bg-[#09090B]/75 backdrop-blur-sm border-white/[0.05]"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <BrandMark />
            <span className="text-[15px] font-semibold tracking-tight text-zinc-100">
              ResumeForge
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 text-[13px] font-medium text-zinc-400 hover:text-zinc-100 rounded-md hover:bg-white/[0.04] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            {!loading && isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-[13px] font-medium text-zinc-400 hover:text-zinc-100 px-3 py-1.5 hidden sm:block transition-colors"
                >
                  Dashboard
                </Link>
                <Link href="/onboarding" className="hidden sm:block">
                  <Button
                    type="button"
                    className="h-9 px-4 text-[13px] bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>New Resume</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
                <UserMenu />
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-[13px] font-medium text-zinc-400 hover:text-zinc-100 px-3 py-1.5 transition-colors hidden sm:block"
                >
                  Sign In
                </Link>
                <Link href="/login?redirectTo=/onboarding">
                  <Button
                    type="button"
                    className="h-9 px-4 text-[13px] bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Start Free</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] lg:hidden transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/[0.08] bg-[#0B0C0F] px-4 py-4 space-y-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col gap-2">
              {!loading && isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-2.5 text-xs font-semibold bg-white/[0.06] text-zinc-100 rounded-md"
                  >
                    Go to Dashboard
                  </Link>
                  <Link
                    href="/onboarding"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-2.5 text-xs font-semibold bg-zinc-100 text-zinc-950 rounded-md"
                  >
                    Create New Resume
                  </Link>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-xs font-semibold bg-white/[0.06] text-zinc-100 rounded-md"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <TemplatePreviews />
        <HowItWorksSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>

      <FooterSection />
    </div>
  );
}
