"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { UserMenu } from "@/components/navigation/UserMenu";
import { BrandLogoIcon } from "@/components/navigation/BrandLogo";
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
  { label: "Features", href: "#features" },
  { label: "Templates", href: "/templates" },
  { label: "ATS Checker", href: "/ats-checker" },
  { label: "Career Roadmaps", href: "/career-roadmap" },
  { label: "FAQ", href: "#faq" },
];

export function LandingPageClient() {
  const { isAuthenticated, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-100 relative overflow-x-clip">
      {/* ══════════════════════════════════════════════════════════════
          FLOATING PILL GLASSMORPHIC NAVBAR
          ══════════════════════════════════════════════════════════════ */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto px-4 sm:px-5 py-2.5 rounded-full transition-all duration-300 pointer-events-auto flex items-center justify-between border ${
            scrolled
              ? "bg-card/90 backdrop-blur-xl border-white/[0.12] shadow-2xl shadow-black/50"
              : "bg-card/65 backdrop-blur-lg border-white/[0.08] shadow-lg shadow-black/25"
          }`}
        >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <BrandLogoIcon size={32} className="w-8 h-8 rounded-lg shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform" />
            <span className="font-extrabold text-base tracking-tight text-foreground">
              Resume<span className="bg-gradient-to-r from-sky-300 to-cyan-400 bg-clip-text text-transparent">Forge</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-white/[0.06] rounded-full transition-all whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA & User Menu */}
          <div className="flex items-center gap-2 shrink-0">
            {!loading && isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground px-3 py-1.5 hidden sm:block transition-colors"
                >
                  Dashboard
                </Link>
                <Link href="/onboarding" className="hidden sm:block">
                  <Button
                    type="button"
                    className="h-8 sm:h-9 px-4 sm:px-5 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-full shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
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
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground px-3 py-1.5 transition-colors hidden sm:block"
                >
                  Sign In
                </Link>
                <Link href="/login?redirectTo=/onboarding">
                  <Button
                    type="button"
                    className="h-8 sm:h-9 px-4 sm:px-5 text-xs bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-full shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Start Free</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/[0.06] lg:hidden transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-6xl mx-auto mt-2 p-4 rounded-2xl bg-card/95 backdrop-blur-xl border border-white/[0.1] shadow-2xl pointer-events-auto space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 text-sm font-semibold text-foreground hover:bg-white/[0.06] rounded-xl transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-2 border-t border-white/[0.08] flex flex-col gap-2">
              {!loading && isAuthenticated ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-2.5 text-xs font-bold bg-white/[0.06] text-foreground rounded-xl"
                  >
                    Go to Dashboard
                  </Link>
                  <Link
                    href="/onboarding"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-2.5 text-xs font-extrabold bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl"
                  >
                    Create New Resume
                  </Link>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2.5 text-xs font-bold bg-white/[0.06] text-foreground rounded-xl"
                >
                  Sign In to Existing Account
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Sections */}
      <main className="flex-1 relative z-[2]">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TemplatePreviews />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>

      {/* Footer */}
      <FooterSection />
    </div>
  );
}
