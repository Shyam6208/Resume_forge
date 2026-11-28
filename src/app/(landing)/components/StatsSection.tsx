"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Compass, CheckCircle, ShieldCheck } from "lucide-react";

const STATS = [
  { value: 98, suffix: "%", label: "ATS Pass Rate", icon: CheckCircle, desc: "Tested against Workday & Greenhouse" },
  { value: 7, suffix: "", label: "Career Roadmaps", icon: Compass, desc: "Frontend, Backend, Full Stack, Java, Python, Data & DevOps" },
  { value: 3, suffix: "", label: "Export Formats", icon: Award, desc: "Vector PDF, Word DOCX & Plain Text" },
  { value: 0, suffix: "", label: "Hidden Paywalls", display: "Zero", icon: ShieldCheck, desc: "100% free & watermark-free forever" },
];

const COMPANIES = [
  "Google",
  "Microsoft",
  "Amazon",
  "Stripe",
  "Meta",
  "Razorpay",
  "Uber",
  "Netflix",
  "Apple",
  "Shopify",
  "Swiggy",
  "Atlassian",
];

function CountUp({ target, suffix, display }: { target: number; suffix: string; display?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!isInView || display) return;
    let start = 0;
    const duration = 1200;
    const step = Math.max(1, Math.ceil(target / (duration / 16)));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, display]);

  return (
    <span ref={ref} className="tabular-nums">
      {display ?? `${count}${suffix}`}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative w-full py-14 px-4 sm:px-6 border-y border-white/[0.08] bg-[#090D16]/70 overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Company Logo Ticker */}
        <div className="space-y-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-sky-400/80">
            Built for applicants targeting leading engineering teams
          </p>
          <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <div className="animate-marquee flex items-center gap-12 py-2">
              {[...COMPANIES, ...COMPANIES].map((company, idx) => (
                <div
                  key={`${company}-${idx}`}
                  className="flex items-center gap-2 text-muted-foreground/75 hover:text-sky-400 font-bold text-sm tracking-tight transition-colors select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400/50" />
                  <span className="text-base">{company}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#0B101B] border border-white/[0.08] hover:border-sky-500/30 transition-all duration-300 group shadow-lg shadow-black/20"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">Included</span>
                </div>
                <div className="text-2xl sm:text-3xl font-black text-foreground tracking-tight group-hover:text-sky-400 transition-colors">
                  <CountUp target={stat.value} suffix={stat.suffix} display={stat.display} />
                </div>
                <div className="text-xs font-bold text-foreground mt-1">{stat.label}</div>
                <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">{stat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
