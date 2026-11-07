"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Image as ImageIcon,
  Calendar,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  X,
  Maximize2,
  Layers,
  Sparkles,
} from "lucide-react";
import { DEMO_TRADE_MAPPINGS, TradeMappingItem } from "@/lib/demo-data";

export default function TradeMappings() {
  const [selectedMapping, setSelectedMapping] = useState<TradeMappingItem | null>(null);

  return (
    <section
      id="trade-mappings"
      aria-label="Historical Trade Mappings Gallery"
      className="py-10 sm:py-16 lg:py-20 bg-background relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
              <Layers className="w-3.5 h-3.5 flex-shrink-0" />
              <span>VISUAL CASE STUDIES (DEMO)</span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              HISTORICAL TRADE MAPPINGS
            </h2>
            <p className="mt-2 text-xs sm:text-base text-neutral-400 max-w-2xl font-light">
              Deconstructed institutional market structures, key inflection entries, and documented
              Trend Lock execution pathways.
            </p>
          </div>
          <div className="text-[11px] sm:text-xs font-mono text-neutral-500">
            Tap any blueprint card to inspect setup details
          </div>
        </div>

        {/* Trade Mappings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DEMO_TRADE_MAPPINGS.map((item, index) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedMapping(item)}
              className="cursor-pointer group rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/50 hover:shadow-gold-subtle transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Graphic Mockup Area */}
              <div
                className={`h-40 sm:h-48 w-full bg-gradient-to-br ${item.imagePlaceholderGradient} p-4 sm:p-5 relative flex flex-col justify-between border-b border-white/10 overflow-hidden`}
              >
                {/* Background Candlestick Graphic Silhouette */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center"
                  aria-hidden="true"
                >
                  <svg className="w-full h-full text-white/30" viewBox="0 0 300 120" fill="none">
                    <line x1="50" y1="20" x2="50" y2="100" stroke="currentColor" strokeWidth="1" />
                    <rect x="42" y="35" width="16" height="50" fill="currentColor" />
                    <line x1="110" y1="10" x2="110" y2="110" stroke="currentColor" strokeWidth="1" />
                    <rect x="102" y="25" width="16" height="60" fill="currentColor" />
                    <line x1="170" y1="40" x2="170" y2="110" stroke="currentColor" strokeWidth="1" />
                    <rect x="162" y="50" width="16" height="40" fill="currentColor" />
                    <line x1="230" y1="10" x2="230" y2="90" stroke="currentColor" strokeWidth="1" />
                    <rect x="222" y="20" width="16" height="50" fill="currentColor" />
                  </svg>
                </div>

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-gold-300 border border-gold-500/30">
                    {item.instrument}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {item.direction === "BULLISH" ? (
                      <span className="px-2 py-0.5 rounded bg-bull/20 text-bull text-[10px] font-mono font-bold border border-bull/30 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> LONG
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-bear/20 text-bear text-[10px] font-mono font-bold border border-bear/30 flex items-center gap-1">
                        <TrendingDown className="w-3 h-3" /> SHORT
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Setup Type & Outcome Pill */}
                <div className="relative z-10">
                  <div className="text-[11px] font-mono text-neutral-400 mb-1">
                    {item.chartPattern}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-extrabold text-bull bg-black/60 px-2 py-0.5 rounded border border-white/10">
                      {item.outcome}
                    </span>
                    <span className="text-xs font-mono font-bold text-gold-400 bg-black/60 px-2 py-0.5 rounded border border-white/10">
                      R:R {item.riskReward}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                    <span>•</span>
                    <span className="text-gold-400/90">{item.setupType}</span>
                  </div>
                  <h3 className="text-base font-display font-bold text-white group-hover:text-gold-300 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {item.commentary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gold-400 group-hover:text-gold-300">
                  <span className="flex items-center gap-1 font-semibold">
                    Inspect Blueprint
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal for Detailed Inspection */}
        <AnimatePresence>
          {selectedMapping && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
              onClick={() => setSelectedMapping(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl rounded-2xl bg-[#121212] border border-gold-500/40 shadow-2xl p-6 sm:p-8 overflow-hidden"
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedMapping(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-700 transition-colors"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded bg-gold-500/20 text-gold-300 text-xs font-mono font-bold">
                    {selectedMapping.instrument}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    {selectedMapping.date}
                  </span>
                </div>
                <h3 className="text-2xl font-display font-extrabold text-white">
                  {selectedMapping.title}
                </h3>
                <p className="text-xs font-mono text-gold-400 mt-1">
                  Setup Pattern: {selectedMapping.chartPattern}
                </p>

                {/* Simulated Chart Visualizer Banner */}
                <div
                  className={`my-6 h-48 rounded-xl bg-gradient-to-r ${selectedMapping.imagePlaceholderGradient} border border-white/10 p-5 flex flex-col justify-between relative overflow-hidden`}
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-neutral-400">
                      NIFTY TREND LOCK™ EXECUTION VISUALIZER
                    </span>
                    <span className="text-gold-400 font-bold">
                      {selectedMapping.setupType}
                    </span>
                  </div>

                  <div className="text-center my-auto">
                    <div className="text-3xl font-display font-black text-white">
                      {selectedMapping.outcome}
                    </div>
                    <div className="text-xs font-mono text-neutral-300 mt-1">
                      Validated Risk-to-Reward: {selectedMapping.riskReward}
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-neutral-500 flex justify-between">
                    <span>Entry Zone Respected</span>
                    <span>15m Institutional Confirmation</span>
                  </div>
                </div>

                {/* Setup Commentary Breakdown */}
                <div className="space-y-3 text-xs sm:text-sm text-neutral-300">
                  <h4 className="font-mono text-xs uppercase font-bold text-neutral-400 tracking-wider">
                    TECHNICAL COMMENTARY & ORDER FLOW LOGIC:
                  </h4>
                  <p className="leading-relaxed bg-[#181818] p-4 rounded-xl border border-white/5">
                    {selectedMapping.commentary}
                  </p>
                </div>

                {/* Notice */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                  <span>Record ID: {selectedMapping.id} (Illustrative Demo)</span>
                  <button
                    onClick={() => setSelectedMapping(null)}
                    className="text-gold-400 hover:underline font-bold"
                  >
                    Close Preview
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
