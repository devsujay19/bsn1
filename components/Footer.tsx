"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  ArrowUp,
  Mail,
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
              <span>STATUTORY RISK DISCLOSURE & SEBI COMPLIANCE NOTICE</span>
            </h4>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-light">
              {SITE_CONFIG.disclaimers.generalRisk}
            </p>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono">
              Hypothetical or simulated performance results have inherent limitations. No representation is being made that any account will or is likely to achieve profits or losses similar to those shown.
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
              International-standard financial trading authority, market intelligence research desk,
              and proprietary Nifty Trend Lock™ analytical ecosystem.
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
                <Link href="#trade-mappings" className="hover:text-gold-300 transition-colors">
                  Historical Trade Mappings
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
                  Institutional Admissions
                </Link>
              </li>
              <li>
                <Link href="/admin-demo" className="text-gold-400/80 hover:text-gold-300 transition-colors">
                  Admin Demo Portal &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Desk Contact Placeholders */}
          <div>
            <h5 className="text-white font-mono uppercase tracking-wider text-xs font-bold mb-4">
              Desk Contact
            </h5>
            <ul className="space-y-2.5 text-xs font-mono">
              <li className="text-neutral-300">{SITE_CONFIG.contact.supportEmail}</li>
              <li className="text-neutral-500">{SITE_CONFIG.contact.deskHours}</li>
              <li className="text-neutral-500">{SITE_CONFIG.contact.location}</li>
              <li className="pt-2">
                <Link
                  href="#contact"
                  className="inline-block px-3 py-1.5 rounded-lg bg-gold-500/10 border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-black font-sans font-bold text-xs transition-all"
                >
                  Submit VIP Enquiry &rarr;
                </Link>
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
