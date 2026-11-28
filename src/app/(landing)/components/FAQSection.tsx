"use client";

import Link from "next/link";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";

const FAQS = [
  {
    id: "faq-1",
    question: "Is ResumeForge genuinely free without watermark locks?",
    answer:
      "Yes. Account creation, AI bullet tailoring, OCR ATS scanning, all 7 structured Career Roadmaps, hosted portfolio pages, and A4 PDF/DOCX exports carry zero credit card requirements and zero watermarks.",
  },
  {
    id: "faq-2",
    question: "How does JD Auto-Tailor adjust my bullets?",
    answer:
      "Paste the target job description into the tailor drawer inside the editor. It surfaces missing domain terms and rewrites your existing project or role summaries cleanly without inventing fabricated titles or fake metrics.",
  },
  {
    id: "faq-3",
    question: "How does the Hosted Portfolio & QR code stay updated?",
    answer:
      "Every published resume exposes a clean /r/your-slug route along with a downloadable SVG/PNG QR badge. Saving edits in the studio updates your public page immediately, and you can toggle visibility anytime.",
  },
  {
    id: "faq-4",
    question: "Are the Career Roadmaps AI-generated on the fly?",
    answer:
      "No. The 7 developer tracks (Frontend, Backend, Full Stack, Java, Python, Data Analyst, and DevOps) come from curated static curricula with official documentation links, milestone project specs, and synced task checklists.",
  },
  {
    id: "faq-5",
    question: "What file types can I import or export?",
    answer:
      "You can upload PDF, DOCX, or PNG/JPG resumes into the ATS Scanner and importer. From the builder, export A4 vector PDFs, editable Microsoft Word (.docx) files, or plain-text (.txt) fallbacks.",
  },
  {
    id: "faq-6",
    question: "Can I test the editor before signing up?",
    answer:
      "Yes—open the interactive studio sandbox at /editor/test or scan any resume directly on /ats-checker with no account required.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left Sticky Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="text-[11px] font-[family-name:var(--font-code-mono)] uppercase tracking-[0.16em] text-zinc-500">
            05 / Reference
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.1] text-zinc-50">
            Questions,{" "}
            <span className="font-[family-name:var(--font-display-serif)] italic font-normal text-zinc-300">
              answered plainly.
            </span>
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Technical details on export fidelity, parser handling, roadmaps, and public portfolios.
          </p>
          <div className="pt-2">
            <Link
              href="/editor/test"
              className="text-xs font-medium text-zinc-200 hover:text-white inline-flex items-center gap-1.5 underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors"
            >
              <span>Inspect the editor directly</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right Hairline Accordion */}
        <div className="lg:col-span-8 border-t border-white/[0.08]">
          <Accordion className="w-full">
            {FAQS.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border-b border-white/[0.08] py-1"
              >
                <AccordionTrigger className="py-5 text-sm sm:text-[15px] font-medium text-zinc-100 hover:text-white hover:no-underline cursor-pointer">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-zinc-400 leading-relaxed pb-5 pr-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
