"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import { faqs } from "@/data/faqs";
import clsx from "clsx";

const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = faqs.filter(
    (f) => activeCategory === "All" || f.category === activeCategory
  );

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-24 border-b border-slate-800/60 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-6">
              <span className="w-8 h-px bg-sky-400" /> FAQs <span className="w-8 h-px bg-sky-400" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Frequently Asked
              <span className="gradient-text block">Questions</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              RapidRadio recognises that RFID technology is an emerging space with many
              unknown parameters. Here are clear answers to common RFID questions,
              gathered from multiple reliable sources.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Category filter */}
      <section className="py-5 border-b border-slate-800/40 bg-slate-900/20 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                activeCategory === cat
                  ? "bg-sky-500 border-sky-500 text-white"
                  : "border-slate-700 text-slate-400 hover:border-sky-500/50 hover:text-sky-400"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          {filtered.map((faq, i) => (
            <AnimatedSection key={faq.id} delay={i * 0.05}>
              <div
                className={clsx(
                  "rounded-2xl border transition-all duration-200 overflow-hidden",
                  openId === faq.id
                    ? "border-sky-500/30 bg-slate-900/80"
                    : "border-slate-800/70 bg-slate-900/40 hover:border-slate-700"
                )}
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <div>
                    <div className="text-xs font-semibold text-sky-400 mb-1">{faq.category}</div>
                    <span className="text-slate-100 font-medium leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={clsx(
                      "w-5 h-5 text-slate-400 shrink-0 ml-4 transition-transform duration-200",
                      openId === faq.id && "rotate-180 text-sky-400"
                    )}
                  />
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="mt-16 text-center">
          <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/60">
            <p className="text-slate-300 font-medium mb-2">
              Didn&apos;t find your answer?
            </p>
            <p className="text-slate-400 text-sm mb-6">
              Our RFID experts are happy to answer any specific questions about your
              application, product selection, or integration requirements.
            </p>
            <a
              href="mailto:reachus@rapidradio.co.in"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-500/25"
            >
              Ask Our Team
            </a>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
