"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Mic,
  Globe,
  FileText,
  Zap,
  Check,
  QrCode,
  Flame,
  Volume2,
  Copy,
  ExternalLink,
  Compass,
  Play,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

type ShowcaseTab = "tailor" | "ats" | "voice" | "portfolio" | "roadmap";

export function HeroSection() {
  const { isAuthenticated } = useAuth();
  const buildLink = isAuthenticated ? "/onboarding" : "/login?redirectTo=/onboarding";
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("tailor");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[780px] h-[520px] bg-gradient-to-b from-blue-600/18 via-cyan-500/10 to-transparent rounded-full blur-[140px] -z-10" />
        <div className="absolute top-1/3 left-1/4 w-[380px] h-[380px] bg-cyan-500/10 rounded-full blur-[130px] -z-10" />
        <div className="absolute top-1/2 right-1/4 w-[420px] h-[420px] bg-violet-600/14 rounded-full blur-[140px] -z-10" />
      </div>

      {/* Subtle Technical Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-6xl mx-auto w-full z-10 flex flex-col items-center text-center space-y-6">
        {/* Announcement Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-medium shadow-sm hover:bg-cyan-500/15 transition-colors"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
          </span>
          <span className="font-bold text-foreground">ResumeForge 2.0</span>
          <span className="text-muted-foreground/60">•</span>
          <Link
            href="/career-roadmap"
            className="flex items-center gap-1 text-cyan-200/90 hover:text-cyan-100 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI Auto-Tailor + 7 Developer Roadmaps</span>
          </Link>
        </motion.div>

        {/* Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="space-y-4 max-w-4xl"
        >
          <h1 className="text-[clamp(2.15rem,4.1vw+0.5rem,4.15rem)] font-black text-foreground tracking-[-0.035em] leading-[1.06]">
            Architected to beat ATS parsers.{" "}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              Engineered to land the offer.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
            Paste any job description to auto-inject missing ATS keywords, rehearse with live AI voice interviews, publish a QR portfolio, and export watermark-free A4 PDFs—100% free.
          </p>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto pt-1"
        >
          <Link href={buildLink} className="w-full sm:w-auto">
            <Button
              type="button"
              className="w-full sm:w-auto h-12 px-8 text-sm bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 text-white font-extrabold rounded-xl shadow-lg shadow-blue-600/25 transition-all hover:shadow-violet-500/30 hover:scale-[1.02] flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Build Free Resume</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>

          <Link href="/editor/test" className="w-full sm:w-auto">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto h-12 px-6 text-sm bg-card/65 backdrop-blur-md border-white/[0.1] text-foreground hover:bg-white/[0.08] hover:border-cyan-500/35 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
              <span>Try Interactive Demo</span>
            </Button>
          </Link>

          <Link href="/ats-checker" className="w-full sm:w-auto">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto h-12 px-6 text-sm bg-card/65 backdrop-blur-md border-white/[0.1] text-foreground hover:bg-white/[0.08] hover:border-emerald-500/35 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Free ATS Scanner</span>
            </Button>
          </Link>
        </motion.div>

        {/* Live Metrics Trust Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground pt-1"
        >
          <span className="flex items-center gap-1.5 font-medium text-foreground/85">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            Workday, Greenhouse &amp; Taleo Tested
          </span>
          <span className="hidden sm:inline text-white/15">•</span>
          <span className="flex items-center gap-1.5 font-medium text-foreground/85">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Zero Paywalls, Zero Watermarks
          </span>
          <span className="hidden sm:inline text-white/15">•</span>
          <span className="flex items-center gap-1.5 font-medium text-foreground/85">
            <Mic className="w-3.5 h-3.5 text-teal-400" />
            Voice Mock Interview + 7 Career Roadmaps
          </span>
        </motion.div>

        {/* ══════════════════════════════════════════════════════════════
            INTERACTIVE HERO STUDIO SHOWCASE
            ══════════════════════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl mt-6 text-left"
        >
          {/* Ambient Glow behind Studio Window */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-violet-500/20 rounded-3xl blur-xl opacity-75 -z-10" />

          {/* Floating Proof Pill Badges (xl+ only to prevent overlap on 1024px) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="hidden xl:flex absolute -left-10 top-16 z-30 items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-card/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl shadow-black/60"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-black text-xs">
              98%
            </div>
            <div>
              <p className="text-[11px] font-bold text-foreground">ATS Screen Passed</p>
              <p className="text-[10px] text-muted-foreground">Workday &amp; Greenhouse Verified</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="hidden xl:flex absolute -right-10 bottom-14 z-30 items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-card/95 backdrop-blur-xl border border-white/[0.12] shadow-2xl shadow-black/60"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Flame className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-foreground">Interview Offer Received</p>
              <p className="text-[10px] text-muted-foreground">Stripe • Staff Engineer ($210k)</p>
            </div>
          </motion.div>

          {/* Main Studio Frame */}
          <div className="rounded-2xl border border-white/[0.1] bg-card/95 backdrop-blur-2xl shadow-2xl shadow-black/60 overflow-hidden">
            {/* Top Browser Chrome Bar */}
            <div className="flex flex-col lg:flex-row items-center justify-between px-4 sm:px-6 py-3 border-b border-white/[0.08] bg-background/80 gap-3">
              {/* Traffic light window controls */}
              <div className="flex items-center gap-2 self-start lg:self-auto">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono font-medium text-muted-foreground ml-2 hidden sm:inline">
                  resumeforge.app/studio
                </span>
              </div>

              {/* Interactive Showcase Tabs */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-background/90 border border-white/[0.06] overflow-x-auto max-w-full">
                {[
                  { id: "tailor", label: "AI Tailor", icon: Zap },
                  { id: "ats", label: "ATS (98%)", icon: CheckCircle2 },
                  { id: "voice", label: "Voice Prep", icon: Mic },
                  { id: "portfolio", label: "Portfolio + QR", icon: Globe },
                  { id: "roadmap", label: "Roadmaps", icon: Compass },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id as ShowcaseTab)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold shadow-md shadow-blue-600/25"
                          : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-cyan-400"}`} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Live Demo Quick Link */}
              <Link
                href="/editor/test"
                className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/15 px-3 py-1 rounded-full border border-emerald-500/20 transition-colors shrink-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open Live Studio</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {/* Showcase Interactive Canvas */}
            <div className="p-4 sm:p-7 min-h-[370px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {/* 1. AI AUTO-TAILOR TAB */}
                {activeTab === "tailor" && (
                  <motion.div
                    key="tailor"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-5"
                  >
                    <div className="lg:col-span-4 p-4 rounded-xl bg-background/60 border border-white/[0.06] space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">Target Role</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-mono">Stripe • Staff SWE</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Job Description scanned. 4 missing high-frequency ATS keywords detected for this position:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Distributed Systems", "gRPC Microservices", "99.99% Availability", "Kafka Streaming"].map((kw) => (
                          <span
                            key={kw}
                            className="px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-medium flex items-center gap-1"
                          >
                            <span className="w-1 h-1 rounded-full bg-cyan-400" />
                            {kw}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Original Score</span>
                        <span className="font-bold text-rose-400">58% Match</span>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-5 rounded-xl bg-background/80 border border-white/[0.08] space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-rose-400 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                            Before AI Optimization (Generic Bullet)
                          </span>
                          <span className="text-[10px] text-muted-foreground">Lacks metrics &amp; ATS keywords</span>
                        </div>
                        <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/15 text-xs text-foreground/70 line-through decoration-rose-500/50">
                          &quot;Worked on checkout services and helped the team optimize backend database queries for our e-commerce platform.&quot;
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                            Tailored Bullet with Quantified Impact (98% Match)
                          </span>
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            +40% ATS Boost
                          </span>
                        </div>
                        <div className="p-3.5 rounded-lg bg-emerald-500/5 border border-emerald-500/25 text-xs text-foreground leading-relaxed">
                          &quot;Architected high-throughput checkout microservices using <span className="text-cyan-300 font-semibold underline decoration-cyan-400/40">gRPC &amp; Kafka Streaming</span>, reducing p99 latency by 44% and maintaining <span className="text-emerald-400 font-semibold underline decoration-emerald-400/40">99.99% availability</span> across $18M+ daily transactions.&quot;
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-muted-foreground">All 4 missing ATS keywords injected</span>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy("Architected high-throughput checkout microservices using gRPC & Kafka Streaming, reducing p99 latency by 44% and maintaining 99.99% availability across $18M+ daily transactions.")}
                          className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-semibold text-foreground flex items-center gap-1.5 transition-colors border border-white/[0.08] cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-muted-foreground" />
                              <span>Copy Sample</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 2. ATS SCANNER TAB */}
                {activeTab === "ats" && (
                  <motion.div
                    key="ats"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4"
                  >
                    <div className="p-6 rounded-xl bg-background/80 border border-white/[0.08] flex flex-col items-center justify-center text-center space-y-3">
                      <div className="relative w-28 h-28 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            stroke="#06b6d4"
                            strokeWidth="8"
                            strokeDasharray="264"
                            strokeDashoffset="6"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl font-black text-foreground">98%</span>
                          <span className="text-[10px] text-emerald-400 font-semibold uppercase">Excellent</span>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-foreground">ATS Compatibility</h4>
                        <p className="text-xs text-muted-foreground">Upload PDF, Image, or DOCX</p>
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-background/80 border border-white/[0.08] space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Enterprise Parsers</h4>
                      <div className="space-y-2">
                        {[
                          { name: "Workday Recruit", status: "100% Parsed" },
                          { name: "Greenhouse Software", status: "100% Parsed" },
                          { name: "Lever Hire", status: "100% Parsed" },
                          { name: "Oracle Taleo", status: "97% Parsed" },
                        ].map((p) => (
                          <div key={p.name} className="flex items-center justify-between p-2 rounded-lg bg-card border border-white/[0.04]">
                            <span className="text-xs font-medium text-foreground">{p.name}</span>
                            <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                              {p.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-background/80 border border-white/[0.08] space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Deterministic Checks</h4>
                      <div className="space-y-2.5">
                        {[
                          { label: "High-Value Action Verbs", score: "96%" },
                          { label: "Quantified Revenue & Impact", score: "94%" },
                          { label: "Technical Skills Alignment", score: "100%" },
                          { label: "A4 Single-Column Layout", score: "100%" },
                        ].map((m) => (
                          <div key={m.label} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">{m.label}</span>
                              <span className="font-semibold text-foreground">{m.score}</span>
                            </div>
                            <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 rounded-full" style={{ width: m.score }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 3. VOICE MOCK INTERVIEW TAB */}
                {activeTab === "voice" && (
                  <motion.div
                    key="voice"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="p-6 rounded-xl bg-background/80 border border-white/[0.08] space-y-5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                          <Volume2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-foreground">AI Technical Interviewer (Voice Mode)</span>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">Speaking</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground">Evaluating STAR method, clarity, and quantitative depth</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-card border border-white/[0.06]">
                        <span className="text-[10px] font-mono text-muted-foreground mr-2">01:42 / 02:00</span>
                        <div className="flex items-center gap-0.5 h-6">
                          <span className="w-1 bg-cyan-400 rounded-full eq-bar-1" />
                          <span className="w-1 bg-sky-400 rounded-full eq-bar-2" />
                          <span className="w-1 bg-blue-500 rounded-full eq-bar-3" />
                          <span className="w-1 bg-violet-400 rounded-full eq-bar-4" />
                          <span className="w-1 bg-purple-400 rounded-full eq-bar-5" />
                          <span className="w-1 bg-sky-400 rounded-full eq-bar-2" />
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-card border border-white/[0.06] space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">Current Question</span>
                      <p className="text-sm font-semibold text-foreground leading-snug">
                        &quot;Can you describe a challenging scenario where a distributed database hit a bottleneck in production, and how you traced and rectified the root cause?&quot;
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3 rounded-lg bg-background/60 border border-white/[0.06]">
                        <span className="text-[10px] text-muted-foreground">STAR Methodology</span>
                        <p className="text-xs font-bold text-emerald-400 mt-0.5">Situation &amp; Action Clear (9.4/10)</p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/60 border border-white/[0.06]">
                        <span className="text-[10px] text-muted-foreground">Keywords Detected</span>
                        <p className="text-xs font-bold text-cyan-300 mt-0.5">Indexing, Connection Pool, p99</p>
                      </div>
                      <div className="p-3 rounded-lg bg-background/60 border border-white/[0.06]">
                        <span className="text-[10px] text-muted-foreground">Interview Readiness</span>
                        <p className="text-xs font-bold text-emerald-400 mt-0.5">Top 5% Candidate</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 4. WEB PORTFOLIO & QR TAB */}
                {activeTab === "portfolio" && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-5"
                  >
                    <div className="md:col-span-8 p-5 rounded-xl bg-background/80 border border-white/[0.08] space-y-3.5">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-card border border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-cyan-400" />
                          <span className="text-xs font-mono text-foreground font-semibold">resumeforge.app/r/alex-morgan</span>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Live Sync Active</span>
                      </div>

                      <div className="p-4 rounded-xl bg-card border border-white/[0.06] space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-violet-600 flex items-center justify-center font-bold text-white text-sm">
                            AM
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-foreground">Alex Morgan</h4>
                            <p className="text-xs text-muted-foreground">Full Stack Software Engineer • Distributed Systems</p>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                          Real-time hosted portfolio synchronized with your editor changes—complete with interactive projects, downloadable PDF/print support, and 1-click social sharing.
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-muted-foreground">Public / Private toggle anytime</span>
                        <Link href={buildLink} className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 font-semibold">
                          <span>Publish Yours</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                    <div className="md:col-span-4 p-5 rounded-xl bg-background/80 border border-white/[0.08] flex flex-col items-center justify-center text-center space-y-3">
                      <div className="p-3 bg-white rounded-xl shadow-lg shadow-black/30">
                        <QrCode className="w-24 h-24 text-neutral-900" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-foreground">Recruiter QR Badge</h4>
                        <p className="text-[10px] text-muted-foreground">Download SVG or PNG to embed on resumes</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 5. CAREER ROADMAPS TAB */}
                {activeTab === "roadmap" && (
                  <motion.div
                    key="roadmap"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-5"
                  >
                    <div className="md:col-span-5 p-5 rounded-xl bg-background/80 border border-white/[0.08] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">7 Curated Tracks</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold">Progress Saved</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { name: "Frontend Developer", pct: 82 },
                          { name: "Full Stack Developer", pct: 55 },
                          { name: "Backend Developer", pct: 40 },
                          { name: "DevOps Engineer", pct: 25 },
                        ].map((track) => (
                          <div key={track.name} className="p-2.5 rounded-lg bg-card border border-white/[0.06] space-y-1.5">
                            <div className="flex justify-between text-xs font-semibold text-foreground">
                              <span>{track.name}</span>
                              <span className="text-cyan-400">{track.pct}%</span>
                            </div>
                            <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 rounded-full" style={{ width: `${track.pct}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-7 p-5 rounded-xl bg-background/80 border border-white/[0.08] flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                          Beginner → Intermediate → Production
                        </span>
                        <h4 className="text-base font-bold text-foreground">
                          Master in-demand roles with milestone projects &amp; job prep checklists
                        </h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Each career roadmap includes official documentation links, hands-on portfolio projects with ATS resume tips, and automatic progress tracking across all 7 tracks.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                        <span className="text-xs text-muted-foreground">Java, Python &amp; Data Analyst included</span>
                        <Link
                          href="/career-roadmap"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-bold text-xs shadow-md shadow-blue-600/25"
                        >
                          <span>Explore Roadmaps</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
