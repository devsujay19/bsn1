"use client";

import React from "react";
import Image from "next/image";
import {
  Compass,
  Activity,
  Shield,
  Award,
  CheckCircle,
  TrendingUp,
  UserCheck,
  Quote,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About InfoVibex Trader & Philosophy"
      className="py-10 sm:py-16 lg:py-20 bg-background relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
            <Award className="w-3.5 h-3.5 flex-shrink-0" />
            <span>FOUNDATIONAL DOCTRINE</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            BUILT ON STRATEGY. DRIVEN BY DISCIPLINE.
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Markets are not conquered through speculation or emotional impulse; they are navigated
            through mathematical discipline, structural observation, and relentless risk governance.
          </p>
        </div>

        {/* The Three Core Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {/* Principle 1: ANALYSIS */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/40 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Compass className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-gold-400 uppercase tracking-widest">
                PRINCIPLE 01
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1 mb-2 sm:mb-3">
                ANALYSIS
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-gold-200/90 mb-2 sm:mb-3">
                Structured market observation.
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                Continuous mapping of multi-timeframe price action, liquidity sweeps, and institutional
                order book clusters. We discard speculative prediction in favor of observable market auction theory.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-white/5 text-[10px] sm:text-[11px] font-mono text-neutral-500">
              Institutional Order Flow Focus
            </div>
          </div>

          {/* Principle 2: STRATEGY */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/40 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Activity className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-gold-400 uppercase tracking-widest">
                PRINCIPLE 02
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1 mb-2 sm:mb-3">
                STRATEGY
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-gold-200/90 mb-2 sm:mb-3">
                A disciplined approach to market opportunities.
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                Rules-based execution triggers governed by pre-calculated probabilities. Trades are planned
                with mathematical certainty around entries, targets, and invalidations before risking capital.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-white/5 text-[10px] sm:text-[11px] font-mono text-neutral-500">
              Deterministic Playbooks Only
            </div>
          </div>

          {/* Principle 3: RISK MANAGEMENT */}
          <div className="p-5 sm:p-7 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/40 transition-all flex flex-col justify-between group">
            <div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-[10px] sm:text-xs font-mono font-bold text-gold-400 uppercase tracking-widest">
                PRINCIPLE 03
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white mt-1 mb-2 sm:mb-3">
                RISK MANAGEMENT
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-gold-200/90 mb-2 sm:mb-3">
                Responsible and structured risk awareness.
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                Capital preservation supersedes all else. Uncompromising enforcement of stop-loss invalidations,
                rigorous position-sizing algorithms, and strict drawdown management protect cumulative gains.
              </p>
            </div>
            <div className="mt-5 pt-3.5 border-t border-white/5 text-[10px] sm:text-[11px] font-mono text-neutral-500">
              Uncompromising Capital Defense
            </div>
          </div>
        </div>

        {/* Brand Banner & Trader Profile Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-[#101010] rounded-3xl border border-white/10 p-5 sm:p-8 lg:p-12 shadow-terminal">
          {/* Left: Brand Emblem Presentation */}
          <div className="lg:col-span-5 flex flex-col items-center text-center p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-white/10">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-gold-500 via-silver-300 to-gold-600 shadow-gold-glow overflow-hidden mb-4 sm:mb-6">
              <Image
                src={SITE_CONFIG.logoUrl}
                alt="InfoVibex Official Emblem"
                width={176}
                height={176}
                className="w-full h-full object-cover rounded-full bg-black"
              />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white tracking-wider">
              {SITE_CONFIG.name}
            </h3>
            <p className="text-[11px] sm:text-xs font-mono text-gold-400 tracking-widest uppercase mt-1">
              &ldquo;{SITE_CONFIG.motto}&rdquo;
            </p>
            <div className="mt-3 sm:mt-4 px-3 sm:px-4 py-2 rounded-xl bg-[#161616] border border-white/5 text-[11px] sm:text-xs text-neutral-400 max-w-xs">
              Registered Trading Authority Brand Framework • India & International Markets
            </div>
          </div>

          {/* Right: Trader / Strategist Profile Desk (Editable Placeholders) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-mono text-gold-400 uppercase tracking-wider mb-2">
                <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-400 flex-shrink-0" />
                <span>CHIEF MARKET STRATEGIST PROFILE</span>
                <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-neutral-400">
                  Client Profile Template
                </span>
              </div>
              <h4 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-white">
                Head of Market Intelligence & Quantitative Analysis
              </h4>
              <p className="text-[11px] sm:text-xs font-mono text-neutral-400 mt-1">
                Founder & Lead Analyst • InfoVibex Trader
              </p>

              <div className="relative mt-4 sm:mt-6 p-4 sm:p-5 rounded-2xl bg-[#161616] border border-white/5">
                <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-gold-500/20 absolute top-3 right-3" />
                <p className="text-xs sm:text-sm lg:text-base text-neutral-300 italic leading-relaxed">
                  &ldquo;Trading is not about guessing the future. It is about understanding where market
                  imbalances reside, mapping the high-probability path of institutional money, and having
                  the absolute emotional discipline to act only when our parameters align.&rdquo;
                </p>
              </div>

              <div className="mt-4 sm:mt-6 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 text-xs font-mono">
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-neutral-500 uppercase text-[10px]">Methodology</div>
                  <div className="text-white font-bold mt-0.5 text-xs sm:text-sm">Nifty Trend Lock™</div>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                  <div className="text-neutral-500 uppercase text-[10px]">Core Specialization</div>
                  <div className="text-white font-bold mt-0.5 text-xs sm:text-sm">Index Derivatives</div>
                </div>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 xs:col-span-2 sm:col-span-1">
                  <div className="text-neutral-500 uppercase text-[10px]">Ethos</div>
                  <div className="text-gold-400 font-bold mt-0.5 text-xs sm:text-sm">Zero Speculation</div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/5 text-[10px] sm:text-[11px] font-mono text-neutral-500">
              Note: Professional bio, qualifications, and certifications will be populated with the client&apos;s verified credentials prior to final publication.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
