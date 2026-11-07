import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, AlertTriangle, ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Terms & Conditions & Risk Disclaimer | InfoVibex Trader",
  description: "Official terms of service, statutory risk disclosures, and educational usage parameters.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-300 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      {/* Top Header */}
      <header className="border-b border-white/10 bg-[#090909]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 bg-gold-500 shadow-gold-subtle">
              <Image
                src={SITE_CONFIG.logoUrl}
                alt="InfoVibex Logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-white text-base">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-mono text-gold-400 hover:text-gold-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Main Website</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8 text-sm leading-relaxed">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-red-500/10 text-red-400 font-mono text-xs mb-3 border border-red-500/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>STATUTORY TERMS & RISK DISCLOSURE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Terms & Conditions & Risk Disclaimer
          </h1>
          <p className="text-xs font-mono text-neutral-500 mt-2">
            Official Regulatory Notice • Strictly Educational & Market Intelligence Purpose
          </p>
        </div>

        {/* High Priority Callout */}
        <div className="p-5 rounded-2xl bg-[#140b0b] border border-bear/30 text-xs sm:text-sm text-neutral-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-bear uppercase font-mono tracking-wider">
            <AlertTriangle className="w-4 h-4 text-bear" />
            <span>Substantial Risk Warning Regarding Derivatives & Options Trading</span>
          </div>
          <p className="leading-relaxed">
            Trading financial instruments including equities, index futures, and options carries substantial risk of loss and is not suitable for all investors. You may lose all or more than your initial capital investment. InfoVibex Trader DOES NOT provide guaranteed returns, investment advisory, or portfolio management services.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">1. Nature of Content</h2>
          <p>
            All market levels, commentary, Nifty Trend Lock analyses, and educational resources published by InfoVibex Trader are shared exclusively for market intelligence demonstration and technical educational evaluation. No statement on this website constitutes financial, legal, tax, or investment advice.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">2. No Guarantee of Profits</h2>
          <p>
            Past performance, hypothetical historical mapping outcomes, and demonstration audit datasets do not represent a guarantee or warranty of future trading results. Every market session presents unique volatility, liquidity shifts, and macroeconomic uncertainty.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">3. User Responsibility & SEBI Compliance</h2>
          <p>
            Market participants are entirely responsible for their own investment and execution decisions. You should seek independent counsel from an authorized SEBI-registered Investment Adviser before engaging in active trading operations in Indian or international capital markets.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">4. Intellectual Property</h2>
          <p>
            The InfoVibex Trader brand emblem, official logo, official tagline (&quot;We trade, we build worth&quot;), and proprietary Nifty Trend Lock™ terminology are intellectual property of InfoVibex Trader. Unauthorized reproduction or commercial redistribution is strictly prohibited.
          </p>
        </section>

        <div className="pt-6 border-t border-white/10 text-xs font-mono text-neutral-500">
          Official Registered Address: Mumbai & Bangalore, India • InfoVibex Trader Desk
        </div>
      </main>
    </div>
  );
}
