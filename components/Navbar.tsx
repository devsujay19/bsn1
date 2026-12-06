"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, ShieldCheck, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "Daily Levels", href: "#daily-levels" },
  { name: "Mapping Audit", href: "#performance" },
  { name: "About", href: "#about" },
  { name: "VIP Membership", href: "#vip" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section
      const sections = NAV_LINKS.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Advisory Banner - Fully responsive without horizontal collision */}
      <aside
        aria-label="System Notice"
        className="bg-[#090909] border-b border-gold-500/15 py-1 px-3 text-center text-[10px] sm:text-[11px] font-mono text-neutral-400 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 relative z-50"
      >
        <span className="flex items-center gap-1.5 text-gold-400 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
          <span>OFFICIAL TRADING AUTHORITY</span>
        </span>
        <span className="hidden md:inline text-neutral-600">•</span>
        <span className="hidden sm:inline text-neutral-400">
          Nifty Trend Lock™ Suite
        </span>
        <span className="text-neutral-600 hidden xs:inline">•</span>
      </aside>

      {/* Main Sticky Navbar - Always has solid dark background so content never bleeds through */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-white/10 shadow-terminal ${
          isScrolled
            ? "bg-[#080808]/98 backdrop-blur-md py-2.5 sm:py-3"
            : "bg-[#090909] sm:bg-[#090909]/95 backdrop-blur-md py-3 sm:py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Official Brand Logo & Name */}
            <Link
              href="#hero"
              className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-lg p-0.5 min-w-0 flex-shrink"
            >
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full p-0.5 bg-gradient-to-tr from-gold-600 via-gold-400 to-silver-400 shadow-gold-subtle group-hover:shadow-gold-glow transition-all duration-300 overflow-hidden flex-shrink-0">
                <Image
                  src={SITE_CONFIG.logoUrl}
                  alt={`${SITE_CONFIG.name} Official Brand Logo`}
                  width={44}
                  height={44}
                  priority
                  className="rounded-full object-cover w-full h-full bg-black"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-1 sm:gap-1.5 flex-nowrap">
                  <span className="font-display font-bold tracking-wider text-white text-sm sm:text-lg group-hover:text-gold-400 transition-colors whitespace-nowrap">
                    INFOVIBEX
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-mono px-1 sm:px-1.5 py-0.2 rounded bg-gold-500/10 text-gold-400 border border-gold-500/30 font-semibold tracking-widest whitespace-nowrap">
                    EDGE
                  </span>
                </div>
                <span className="hidden max-w-[300px] whitespace-normal break-words text-[9px] leading-tight tracking-widest font-mono text-muted-foreground sm:block">
                  {SITE_CONFIG.tagline.toUpperCase()}
                </span>
              </div>
            </Link>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden 2xl:flex shrink-0 flex-nowrap items-center gap-1 whitespace-nowrap bg-[#101010]/80 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative shrink-0 whitespace-nowrap px-3 py-1.5 text-xs font-medium tracking-wide rounded-full transition-all duration-200 ${
                      isActive
                        ? "text-gold-300 font-semibold"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-gold-500/15 border border-gold-500/30 rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 whitespace-nowrap">{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Desktop Action CTAs */}
            <div className="hidden 2xl:flex items-center gap-2.5 flex-shrink-0">
              <Link
                href="#community"
                className="px-3 py-2 text-xs font-semibold text-neutral-300 hover:text-white hover:bg-white/5 border border-white/10 rounded-lg transition-all"
              >
                Join Community
              </Link>
              <Link
                href="#contact"
                className="relative group overflow-hidden px-3.5 py-2 text-xs font-bold text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 rounded-lg shadow-gold-subtle hover:shadow-gold-glow transition-all duration-300 flex items-center gap-1.5"
              >
                <span>Join Channels</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Actions: Clean Compact CTA + Touch-friendly Hamburger */}
            <div className="flex 2xl:hidden items-center gap-2 flex-shrink-0">
              <Link
                href="#contact"
                className="hidden xs:inline-flex items-center justify-center px-2.5 py-1.5 min-h-[36px] text-[11px] font-bold text-black bg-gradient-to-r from-gold-400 to-gold-500 rounded-lg shadow-gold-subtle"
              >
                Channels
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-h-[40px] min-w-[40px] p-2 text-neutral-300 hover:text-white rounded-lg border border-white/15 bg-[#141414] focus:outline-none focus:ring-2 focus:ring-gold-500 flex items-center justify-center"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 text-gold-400" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="2xl:hidden border-t border-white/10 bg-[#0a0a0a] px-4 py-5 shadow-2xl overflow-hidden"
            >
              <nav className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-neutral-300 hover:text-gold-300 hover:bg-white/5 border border-transparent hover:border-gold-500/20 transition-all"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-500" />
                  </Link>
                ))}
                <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href="#community"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 px-4 text-xs font-semibold text-neutral-200 border border-white/15 rounded-lg bg-neutral-900 min-h-[40px] flex items-center justify-center"
                  >
                    Join Free Community
                  </Link>
                  <Link
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 px-4 text-xs font-bold text-black bg-gradient-to-r from-gold-400 to-gold-500 rounded-lg shadow-gold-subtle min-h-[40px] flex items-center justify-center"
                  >
                    WhatsApp & Telegram
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
