"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Mic,
  Globe,
  Send,
  Target,
  FileSpreadsheet,
  Sparkles,
  Volume2,
  Download,
  Copy,
  Check,
  QrCode,
  Layers,
  Compass,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export function FeaturesSection() {
  const [tailorState, setTailorState] = useState<"after" | "before">("after");
  const [exportFormat, setExportFormat] = useState<"pdf" | "docx" | "txt">("pdf");
  const [copiedOutreach, setCopiedOutreach] = useState(false);

  const handleCopyOutreach = () => {
    navigator.clipboard.writeText(
      "Hi Sarah, I saw the Staff Frontend role at Stripe and tailored my experience in high-concurrency micro-frontends (reduced p99 latency by 44%). Would love to share my portfolio: resumeforge.app/r/alex-morgan"
    );
    setCopiedOutreach(true);
    setTimeout(() => setCopiedOutreach(false), 2000);
  };

  return (
    <section id="features" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto relative">
      {/* Background glow behind Bento */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-r from-cyan-500/10 via-blue-600/10 to-violet-500/12 blur-[160px] pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="space-y-4 max-w-2xl mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          <Layers className="w-3.5 h-3.5" />
          <span>Interactive Bento Suite</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-foreground tracking-[-0.025em] leading-[1.1]">
          Tools that turn cold applications{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
            into confirmed offers.
          </span>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          From deterministic ATS keyword auto-injection and interactive career roadmaps to live AI voice mock interviews.
        </p>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          BENTO GRID
          ══════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* BENTO CARD 1: 1-Click AI Auto-Tailor (8 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="md:col-span-8 p-6 sm:p-7 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-6 group relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">1-Click ATS Auto-Tailor</h3>
                <p className="text-xs text-muted-foreground">Scans job descriptions and re-engineers bullets with missing keywords</p>
              </div>
            </div>

            <div className="flex items-center p-1 rounded-lg bg-background border border-white/[0.06] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setTailorState("before")}
                className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                  tailorState === "before"
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Original (60%)
              </button>
              <button
                type="button"
                onClick={() => setTailorState("after")}
                className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                  tailorState === "after"
                    ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white font-extrabold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                AI-Tailored (98%)
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-muted-foreground font-mono">Role: Lead Frontend Engineer</span>
              <span className={`font-bold flex items-center gap-1 ${tailorState === "after" ? "text-emerald-400" : "text-rose-400"}`}>
                {tailorState === "after" ? (
                  <>
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>ATS Match: 98% (High Priority Recruiter Flag)</span>
                  </>
                ) : (
                  <span>ATS Match: 60% (Missed Keyword Filter)</span>
                )}
              </span>
            </div>

            {tailorState === "after" ? (
              <div className="p-3.5 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs sm:text-sm text-foreground leading-relaxed">
                &quot;Architected and shipped Next.js micro-frontends with <span className="text-cyan-300 font-semibold underline decoration-cyan-400/40">Zustand &amp; WebSockets</span>, slashing initial bundle by 48% and handling <span className="text-emerald-400 font-semibold underline decoration-emerald-400/40">45,000 req/sec</span> during flash sales.&quot;
              </div>
            ) : (
              <div className="p-3.5 rounded-lg bg-rose-500/5 border border-rose-500/20 text-xs sm:text-sm text-muted-foreground line-through decoration-rose-500/50 leading-relaxed">
                &quot;Built frontend features for our website using React and Redux, worked with other developers and participated in daily standups.&quot;
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[10px] text-muted-foreground self-center mr-1">Injected:</span>
              {["Next.js", "WebSockets", "45k req/sec", "Bundle Optimization"].map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-medium">
                  +{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Powered by Gemini AI + deterministic rules</span>
            <Link href="/editor/test" className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors">
              <span>Try in Demo Editor</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* BENTO CARD 2: Real-time ATS Scorecard (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="md:col-span-4 p-6 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">ATS Scorecard</h3>
              <p className="text-xs text-muted-foreground">PDF, Image &amp; DOCX scanner</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-white/[0.06] space-y-3.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-3xl font-black text-emerald-400">98</span>
                <span className="text-xs text-muted-foreground">/100</span>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold">
                PASSED
              </span>
            </div>

            <div className="space-y-2">
              {[
                { label: "Workday Parsing", val: 100 },
                { label: "Greenhouse Compatibility", val: 100 },
                { label: "Impact Metric Density", val: 94 },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-mono text-foreground font-semibold">{item.val}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 rounded-full" style={{ width: `${item.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link href="/ats-checker" className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center justify-between transition-colors">
            <span>Scan your existing resume free</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* BENTO CARD 3: Voice Mock Interview (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="md:col-span-4 p-6 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">AI Voice Mock Interview</h3>
              <p className="text-xs text-muted-foreground">Simulate real phone screens</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Audio Session
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">01:45</span>
            </div>

            <div className="h-10 flex items-center justify-center gap-1 bg-card rounded-lg px-3">
              <span className="w-1 bg-cyan-400 rounded-full eq-bar-1" />
              <span className="w-1 bg-sky-400 rounded-full eq-bar-2" />
              <span className="w-1 bg-blue-500 rounded-full eq-bar-3" />
              <span className="w-1 bg-violet-400 rounded-full eq-bar-4" />
              <span className="w-1 bg-purple-400 rounded-full eq-bar-5" />
              <span className="w-1 bg-blue-500 rounded-full eq-bar-3" />
              <span className="w-1 bg-sky-400 rounded-full eq-bar-2" />
              <span className="w-1 bg-cyan-400 rounded-full eq-bar-4" />
            </div>

            <p className="text-[11px] text-muted-foreground line-clamp-2">
              &quot;Tell me about an architectural trade-off you made between development velocity and system scalability.&quot;
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-cyan-400 font-semibold">
            <span>Includes STAR scorecards</span>
            <Volume2 className="w-4 h-4" />
          </div>
        </motion.div>

        {/* BENTO CARD 4: Export Studio (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="md:col-span-4 p-6 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Clean Export Studio</h3>
              <p className="text-xs text-muted-foreground">PDF, Word DOCX &amp; Plain Text</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-white/[0.06] space-y-3">
            <div className="flex p-1 rounded-lg bg-card border border-white/[0.06] gap-1">
              {(["pdf", "docx", "txt"] as const).map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setExportFormat(fmt)}
                  className={`flex-1 py-1 rounded text-[11px] font-bold uppercase transition-all cursor-pointer ${
                    exportFormat === fmt
                      ? "bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-card/60 flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-foreground uppercase">{exportFormat} Document</p>
                <p className="text-[10px] text-emerald-400">0 Watermarks • Vector Fonts</p>
              </div>
              <Download className="w-4 h-4 text-cyan-400" />
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Print-ready A4 dimensions engineered to parse reliably across enterprise ATS databases.
          </p>
        </motion.div>

        {/* BENTO CARD 5: Hosted Portfolio + QR (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="md:col-span-4 p-6 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground">Web Portfolio &amp; QR</h3>
              <p className="text-xs text-muted-foreground">Instant live public profile link</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-background/80 border border-white/[0.06] flex items-center gap-4">
            <div className="p-2 bg-white rounded-lg shrink-0">
              <QrCode className="w-12 h-12 text-black" />
            </div>
            <div className="space-y-1 text-xs min-w-0">
              <p className="font-mono font-bold text-foreground truncate">/r/alex-morgan</p>
              <p className="text-[11px] text-muted-foreground">Download SVG/PNG QR codes to attach directly onto printed resumes.</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Supabase real-time sync</span>
            <span className="text-cyan-400 font-semibold">1-Click Share</span>
          </div>
        </motion.div>

        {/* BENTO CARD 6: Interactive Career Roadmaps (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="md:col-span-7 p-6 sm:p-7 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">Interactive Career Roadmaps</h3>
                <p className="text-xs text-muted-foreground">7 curated developer tracks with progress tracking &amp; milestone projects</p>
              </div>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 font-bold uppercase shrink-0">
              New
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { title: "Frontend Developer", meta: "React 19 • Next.js • TypeScript", done: true },
              { title: "Full Stack Developer", meta: "Next.js • PostgreSQL • Stripe", done: true },
              { title: "Java & Spring Boot", meta: "Java 21 • Kafka • Microservices", done: false },
              { title: "DevOps & Cloud", meta: "Docker • Kubernetes • Terraform", done: false },
            ].map((path) => (
              <div key={path.title} className="p-3 rounded-xl bg-background/80 border border-white/[0.06] flex items-start gap-2.5">
                <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${path.done ? "text-emerald-400" : "text-cyan-400/70"}`} />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{path.title}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{path.meta}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-muted-foreground">Includes official docs &amp; interview prep checklists</span>
            <Link
              href="/career-roadmap"
              className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 transition-colors"
            >
              <span>Explore All 7 Paths</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* BENTO CARD 7: Recruiter Outreach Generator (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="md:col-span-5 p-6 sm:p-7 rounded-2xl bg-card border border-white/[0.08] hover:border-violet-400/35 transition-all duration-300 flex flex-col justify-between space-y-5 group"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Send className="w-4 h-4" />
              <span>Direct Recruiter Outreach</span>
            </div>
            <h3 className="text-lg font-bold text-foreground">
              High-conversion LinkedIn InMail &amp; cold emails
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Generate tailored recruiter notes citing your exact resume metrics matched directly to the hiring team&apos;s goals.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-background/80 border border-white/[0.06] space-y-3">
            <p className="text-[11px] text-muted-foreground font-mono line-clamp-2">
              &quot;Hi Sarah, tailored my experience in high-concurrency micro-frontends (reduced p99 latency by 44%)...&quot;
            </p>
            <button
              type="button"
              onClick={handleCopyOutreach}
              className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:from-cyan-400 hover:via-blue-500 hover:to-violet-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-blue-600/25 cursor-pointer"
            >
              {copiedOutreach ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied Note!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Sample Cold Note</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
