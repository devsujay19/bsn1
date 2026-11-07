"use client";

import React from "react";
import Link from "next/link";
import {
  Crown,
  Crosshair,
  Zap,
  ShieldAlert,
  Video,
  Sliders,
  Headphones,
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { VIP_BENEFITS } from "@/lib/demo-data";

const iconMap: Record<string, React.ReactNode> = {
  Crosshair: <Crosshair className="w-5 h-5 text-gold-400" />,
  Zap: <Zap className="w-5 h-5 text-gold-400" />,
  ShieldAlert: <ShieldAlert className="w-5 h-5 text-gold-400" />,
  Video: <Video className="w-5 h-5 text-gold-400" />,
  Sliders: <Sliders className="w-5 h-5 text-gold-400" />,
  Headphones: <Headphones className="w-5 h-5 text-gold-400" />,
};

export default function VIPMembership() {
  return (
    <section
      id="vip"
      aria-label="VIP Elite Membership"
      className="py-10 sm:py-16 lg:py-20 bg-background-alt relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-500/10 border border-gold-500/40 text-gold-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
            <Crown className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span>EXCLUSIVE DESK ACCESS</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            VIP MEMBERSHIP
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Reserved for committed market participants who demand real-time quantitative levels,
            granular execution protocols, and direct strategic desk access.
          </p>
        </div>

        {/* VIP Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-16">
          {VIP_BENEFITS.map((benefit, index) => (
            <div
              key={benefit.title}
              className="p-5 sm:p-7 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/40 hover:shadow-gold-subtle transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-4 sm:mb-5">
                  {iconMap[benefit.icon] || <Sparkles className="w-5 h-5 text-gold-400" />}
                </div>
                <h3 className="text-base sm:text-lg font-display font-bold text-white mb-1.5 sm:mb-2">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-500">
                <span>VIP Priority Tier</span>
                <span className="text-gold-400 font-semibold">Included</span>
              </div>
            </div>
          ))}
        </div>

        {/* Elite Membership Card Box */}
        <div className="relative rounded-3xl bg-gradient-to-r from-gold-950/30 via-neutral-900 to-gold-950/30 border border-gold-500/50 p-6 sm:p-10 lg:p-12 shadow-gold-glow max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-300 font-mono text-xs uppercase tracking-wider mb-4 border border-gold-500/40">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>CONFIDENTIAL ADMISSIONS & ENQUIRY</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
            Ready to Upgrade Your Market Execution?
          </h3>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            We operate an enquiry-based admissions process to maintain a focused community of
            serious traders. Submit your details through our desk to receive onboarding criteria.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-gold-glow hover:shadow-gold-subtle hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>ENQUIRE ABOUT VIP ACCESS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="#faq"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-neutral-900 text-neutral-300 hover:text-white border border-white/10 text-xs sm:text-sm font-semibold transition-all"
            >
              View Membership FAQs
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[11px] font-mono text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-gold-400" /> No Public Billing / Zero Auto-Renewal
            </span>
            <span>•</span>
            <span>Vetted Enrollment Only</span>
            <span>•</span>
            <span>24-Hour Desk Response</span>
          </div>
        </div>
      </div>
    </section>
  );
}
