"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  Crown,
  Check,
  Send,
  MessageSquare,
  Sparkles,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function Community() {
  const [showPendingModal, setShowPendingModal] = useState<string | null>(null);

  const handleLinkClick = (channel: "telegram" | "whatsapp") => {
    const config =
      channel === "telegram"
        ? SITE_CONFIG.community.telegram
        : SITE_CONFIG.community.whatsapp;

    if (!config.isConfigured || !config.url) {
      setShowPendingModal(channel === "telegram" ? "Telegram Channel" : "WhatsApp VIP Desk");
      return;
    }

    window.open(config.url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="community"
      aria-label="InfoVibex Community Portals"
      className="py-10 sm:py-16 lg:py-20 bg-background-alt relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
            <Users className="w-3.5 h-3.5 flex-shrink-0" />
            <span>DISCIPLINED TRADER NETWORK</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            BE PART OF THE INFOVIBEX COMMUNITY
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Connect with a community focused on market intelligence, strategy, and disciplined trading.
            Share market perspectives and discuss disciplined trading.
          </p>
        </div>

        {/* Two Tier Cards: FREE vs VIP */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {/* FREE COMMUNITY CARD */}
          <div className="rounded-3xl bg-[#101010] border border-white/10 p-5 sm:p-8 lg:p-10 flex flex-col justify-between shadow-terminal hover:border-white/20 transition-all">
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono text-neutral-400 tracking-wider uppercase">
                    OPEN TRADER NETWORK
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                    FREE COMMUNITY
                  </h3>
                </div>
                <div className="p-3 rounded-2xl bg-neutral-900 border border-white/10 text-neutral-300">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <p className="text-sm text-neutral-400 mb-8 leading-relaxed">
                Ideal for market participants wanting daily structural overviews, disciplined market principles, and active discussions with fellow traders.
              </p>

              {/* Feature List */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-sm text-neutral-300">
                  <div className="p-1 rounded-full bg-white/10 text-white mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white">Community Updates:</strong> Daily pre-open market posture and macro triggers.
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-300">
                  <div className="p-1 rounded-full bg-white/10 text-white mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white">Market Discussions:</strong> Engage with traders practicing disciplined risk execution.
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-300">
                  <div className="p-1 rounded-full bg-white/10 text-white mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-white">Educational Insights:</strong> Weekend technical chart studies and psychological frameworks.
                  </div>
                </li>
              </ul>
            </div>

            {/* Actions for Free Tier */}
            <div>
              <div className="flex flex-col sm:flex-row gap-3 mb-3">
                <button
                  type="button"
                  onClick={() => handleLinkClick("telegram")}
                  className="flex-1 py-3.5 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/10 transition-all"
                >
                  <Send className="w-4 h-4 text-sky-400" />
                  <span>JOIN FREE COMMUNITY</span>
                </button>
              </div>

              {/* Status Note */}
              <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-500 justify-center">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  Official channels:{" "}
                  {SITE_CONFIG.community.telegram.isConfigured
                    ? "Active Link"
                    : "Pending Client Channel Configuration"}
                </span>
              </div>
            </div>
          </div>

          {/* VIP COMMUNITY CARD (GOLD ACCENTED) */}
          <div className="relative rounded-3xl bg-gradient-to-b from-[#191508] via-[#101010] to-[#0d0d0d] border border-gold-500/40 p-5 sm:p-8 lg:p-10 flex flex-col justify-between shadow-gold-glow hover:border-gold-500 transition-all">
            {/* VIP Exclusive Ribbon */}
            <div className="absolute -top-3.5 right-8 px-3.5 py-1 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 text-black text-[10px] font-mono font-extrabold tracking-widest uppercase shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>ELITE ACCESS</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gold-500/20">
                <div>
                  <span className="text-xs font-mono text-gold-400 tracking-wider uppercase font-semibold">
                    INSTITUTIONAL PRECISION
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-white mt-1">
                    VIP COMMUNITY
                  </h3>
                </div>
                <div className="p-3 rounded-2xl bg-gold-500/20 border border-gold-500/40 text-gold-300">
                  <Crown className="w-6 h-6 text-gold-400" />
                </div>
              </div>

              <p className="text-sm text-neutral-300 mb-8 leading-relaxed">
                Dedicated analytical tier providing high-conviction intraday setups, real-time Nifty Trend Lock order flow alerts, and direct strategic desk access.
              </p>

              {/* Feature List */}
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <div className="p-1 rounded-full bg-gold-500/30 text-gold-300 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-gold-300">Premium Market Analysis:</strong> Real-time levels for Nifty & Bank Nifty with exact invalidation anchors.
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <div className="p-1 rounded-full bg-gold-500/30 text-gold-300 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-gold-300">Exclusive Research:</strong> Institutional open interest shifts, option greeks, and volatility modeling.
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-200">
                  <div className="p-1 rounded-full bg-gold-500/30 text-gold-300 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <strong className="text-gold-300">Direct Desk Guidance:</strong> Priority strategy enquiries and weekly private webinars.
                  </div>
                </li>
              </ul>
            </div>

            {/* Actions for VIP Tier */}
            <div>
              <div className="flex flex-col sm:flex-row gap-3 mb-3">
                <Link
                  href="#vip"
                  className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:opacity-95 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-subtle hover:shadow-gold-glow transition-all"
                >
                  <span>EXPLORE VIP MEMBERSHIP</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => handleLinkClick("whatsapp")}
                  className="py-3.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/15 transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Desk</span>
                </button>
              </div>

              {/* Status Note */}
              <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>
                  VIP access is granted after review. No public auto-billing.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Configuration Notice Modal */}
        {showPendingModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setShowPendingModal(null)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl bg-[#121212] border border-amber-500/40 p-6 shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-4 border border-amber-500/30">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display font-bold text-white mb-2">
                Channel Link Pending Configuration
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed mb-6">
                The official <strong>{showPendingModal}</strong> destination URL has not yet been set in{" "}
                <code className="text-gold-300 bg-black/60 px-1.5 py-0.5 rounded font-mono">
                  {showPendingModal === "whatsapp"
                    ? "NEXT_PUBLIC_WHATSAPP_URL"
                    : "NEXT_PUBLIC_TELEGRAM_URL"}
                </code>{" "}
                environment variable. The link remains disabled until it is configured.
              </p>
              <div className="flex gap-3">
                <Link
                  href="#contact"
                  onClick={() => setShowPendingModal(null)}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-gold-500 text-black font-bold text-xs"
                >
                  View Channel Links
                </Link>
                <button
                  type="button"
                  onClick={() => setShowPendingModal(null)}
                  className="py-2.5 px-4 rounded-lg bg-neutral-800 text-white font-semibold text-xs"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
