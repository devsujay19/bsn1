"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, AlertTriangle } from "lucide-react";
import { DEMO_FAQS } from "@/lib/demo-data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions & Risk Policies"
      className="py-10 sm:py-16 lg:py-20 bg-background-alt relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
            <HelpCircle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>TRANSPARENCY & POLICIES</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Essential clarity regarding our trading methodology, community structure, and strict regulatory risk parameters.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {DEMO_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const isRiskQuestion = faq.question.includes("guarantee trading profits");

            return (
              <div
                key={faq.question}
                className={`rounded-2xl transition-all border ${
                  isRiskQuestion
                    ? "bg-[#141010] border-bear/30"
                    : isOpen
                    ? "bg-[#121212] border-gold-500/30 shadow-gold-subtle"
                    : "bg-[#101010] border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 focus:outline-none min-h-[48px]"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    {isRiskQuestion && (
                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-bear flex-shrink-0" />
                    )}
                    <span
                      className={`text-sm sm:text-lg font-display font-bold ${
                        isRiskQuestion
                          ? "text-red-300"
                          : isOpen
                          ? "text-gold-300"
                          : "text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-gold-400" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                    >
                      <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-1 text-xs sm:text-base text-neutral-300 leading-relaxed border-t border-white/5 font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
