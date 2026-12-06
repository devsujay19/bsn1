"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  ArrowUp,
  Send,
  MessageSquare,
  ShieldCheck,
  Twitter,
  Youtube,
  Linkedin,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/10 text-neutral-400 text-xs">
      {/* Risk Disclaimer Warning Strip */}
      <aside aria-label="Regulatory Risk Warning" className="bg-[#0c0808] border-b border-bear/20 py-5 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-start gap-3 sm:gap-4">
          <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-bear flex-shrink-0 mt-0.5" />
          <div className="space-y-1.5 sm:space-y-2 leading-relaxed">
            <h4 className="text-white font-mono text-[11px] sm:text-xs uppercase font-bold tracking-wider flex items-center gap-2">
              <span>TRADING RISK DISCLOSURE</span>
            </h4>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-light">
              {SITE_CONFIG.disclaimers.generalRisk}
            </p>
          </div>
        </div>
      </aside>

      {/* Main Multi-Column Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-gold-500 to-silver-400 overflow-hidden shadow-gold-subtle flex-shrink-0">
                <Image
                  src={SITE_CONFIG.logoUrl}
                  alt={`${SITE_CONFIG.name} Logo`}
                  width={48}
                  height={48}
                  className="rounded-full object-cover w-full h-full bg-black"
                />
              </div>
              <div>
                <span className="font-display font-extrabold text-white text-lg tracking-wider">
                  {SITE_CONFIG.name}
                </span>
                <p className="text-gold-400 font-mono text-[11px] tracking-wider">
                  &ldquo;{SITE_CONFIG.tagline}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed font-light">
              Market information, desk-published daily levels, and historical mapping outcomes for educational use.
            </p>

            <div className="pt-2 text-xs font-mono text-neutral-500">
              <span className="text-gold-400 font-semibold">{SITE_CONFIG.motto}</span>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h5 className="text-white font-mono uppercase tracking-wider text-xs font-bold mb-4">
              Navigation
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="#hero" className="hover:text-gold-300 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="#daily-levels" className="hover:text-gold-300 transition-colors">
                  Daily Market Intelligence
                </Link>
              </li>
              <li>
                <Link href="#performance" className="hover:text-gold-300 transition-colors">
                  Nifty Trend Lock Audit
                </Link>
              </li>
              <li>
                <Link href="#performance" className="hover:text-gold-300 transition-colors">
                  Historical Mapping Audit
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-gold-300 transition-colors">
                  Trading Philosophy
                </Link>
              </li>
              <li>
                <Link href="#vip" className="hover:text-gold-300 transition-colors">
                  VIP Elite Desk
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-gold-300 transition-colors">
                  Policies & FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Community & Portals */}
          <div>
            <h5 className="text-white font-mono uppercase tracking-wider text-xs font-bold mb-4">
              Community Portals
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="#community" className="hover:text-gold-300 transition-colors flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5 text-sky-400" />
                  <span>Free Telegram Network</span>
                </Link>
              </li>
              <li>
                <Link href="#community" className="hover:text-gold-300 transition-colors flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp VIP Desk</span>
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-gold-300 transition-colors">
                  WhatsApp & Telegram Channels
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Community Channels */}
          <div>
            <h5 className="text-white font-mono uppercase tracking-wider text-xs font-bold mb-4">
              Join Our Channels
            </h5>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link href="#contact" className="flex items-center gap-2 text-neutral-300 hover:text-emerald-300 transition-colors">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  WhatsApp
                </Link>
              </li>
              <li>
                <Link href="#contact" className="flex items-center gap-2 text-neutral-300 hover:text-sky-300 transition-colors">
                  <Send className="w-3.5 h-3.5 text-sky-400" />
                  Telegram
                </Link>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@MdErshadAlam-x5g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-300 transition-colors hover:text-red-300"
                >
                  <Youtube className="w-3.5 h-3.5 text-red-500" />
                  YouTube Channel
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Legal and Copyright */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-center sm:text-left">
          <div className="text-neutral-500 text-[11px] sm:text-xs">
            &copy; {currentYear} {SITE_CONFIG.name}. All Rights Reserved. &bull; &ldquo;{SITE_CONFIG.tagline}&rdquo;
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-neutral-400 text-[11px] sm:text-xs">
            <Link href="/privacy" className="hover:text-gold-300 transition-colors">
              Privacy Policy
            </Link>
            <span>&bull;</span>
            <Link href="/terms" className="hover:text-gold-300 transition-colors">
              Terms & Conditions
            </Link>
            <span>&bull;</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
