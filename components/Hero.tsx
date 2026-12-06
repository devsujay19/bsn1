import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Shield,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Activity,
  Compass,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero & Market Intelligence Overview"
      className="relative isolate flex flex-col justify-between py-8 sm:py-14 lg:py-20 lg:min-h-[85vh] bg-grid-pattern bg-radial-vignette scroll-mt-20"
    >
      {/* Decorative Candlestick Market Background Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden flex items-center justify-center z-[1]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full text-gold-500/20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle candlestick bars */}
          <g stroke="currentColor" strokeWidth="1">
            <line x1="120" y1="180" x2="120" y2="420" stroke="rgba(22, 199, 132, 0.4)" />
            <rect x="110" y="240" width="20" height="110" fill="rgba(22, 199, 132, 0.25)" stroke="rgba(22, 199, 132, 0.6)" />

            <line x1="220" y1="210" x2="220" y2="480" stroke="rgba(234, 57, 67, 0.3)" />
            <rect x="210" y="280" width="20" height="90" fill="rgba(234, 57, 67, 0.25)" stroke="rgba(234, 57, 67, 0.6)" />

            <line x1="340" y1="150" x2="340" y2="390" stroke="rgba(22, 199, 132, 0.4)" />
            <rect x="330" y="190" width="20" height="140" fill="rgba(22, 199, 132, 0.25)" stroke="rgba(22, 199, 132, 0.6)" />

            <line x1="480" y1="120" x2="480" y2="360" stroke="rgba(22, 199, 132, 0.4)" />
            <rect x="470" y="160" width="20" height="120" fill="rgba(22, 199, 132, 0.25)" stroke="rgba(22, 199, 132, 0.6)" />

            <line x1="620" y1="200" x2="620" y2="440" stroke="rgba(234, 57, 67, 0.3)" />
            <rect x="610" y="230" width="20" height="80" fill="rgba(234, 57, 67, 0.25)" stroke="rgba(234, 57, 67, 0.6)" />

            <line x1="760" y1="100" x2="760" y2="340" stroke="rgba(22, 199, 132, 0.5)" />
            <rect x="750" y="130" width="20" height="150" fill="rgba(22, 199, 132, 0.3)" stroke="rgba(22, 199, 132, 0.7)" />

            <line x1="900" y1="90" x2="900" y2="310" stroke="rgba(22, 199, 132, 0.5)" />
            <rect x="890" y="120" width="20" height="120" fill="rgba(22, 199, 132, 0.3)" stroke="rgba(22, 199, 132, 0.7)" />

            <line x1="1040" y1="140" x2="1040" y2="380" stroke="rgba(234, 57, 67, 0.3)" />
            <rect x="1030" y="190" width="20" height="95" fill="rgba(234, 57, 67, 0.25)" stroke="rgba(234, 57, 67, 0.6)" />

            <line x1="1180" y1="80" x2="1180" y2="300" stroke="rgba(22, 199, 132, 0.5)" />
            <rect x="1170" y="100" width="20" height="130" fill="rgba(22, 199, 132, 0.3)" stroke="rgba(22, 199, 132, 0.7)" />

            <line x1="1320" y1="60" x2="1320" y2="280" stroke="rgba(22, 199, 132, 0.5)" />
            <rect x="1310" y="80" width="20" height="140" fill="rgba(22, 199, 132, 0.3)" stroke="rgba(22, 199, 132, 0.7)" />
          </g>

          {/* Smooth Trend line overlay */}
          <path
            d="M 50 480 Q 300 420 500 290 T 900 180 T 1400 90"
            stroke="url(#trend-gradient)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            fill="none"
          />
          <defs>
            <linearGradient id="trend-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EA3943" stopOpacity="0.3" />
              <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#16C784" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Hero Container */}
      <div className="relative z-[2] max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center w-full">
        {/* Official Brand Logo Badge Presentation */}
        <div className="relative inline-flex items-center justify-center p-1 rounded-full mb-4 sm:mb-6">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gold-500/30 via-silver-400/20 to-gold-600/30 blur-md animate-pulse-subtle" />
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full p-1 bg-gradient-to-br from-gold-400 via-gold-600 to-neutral-900 border border-gold-500/40 shadow-gold-glow overflow-hidden">
            <Image
              src={SITE_CONFIG.logoUrl}
              alt="InfoVibex Edge Official Emblem"
              width={128}
              height={128}
              priority
              className="w-full h-full object-cover rounded-full bg-black"
            />
          </div>
        </div>

        {/* Small Premium Brand Identifier Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/50 border border-gold-500/40 text-gold-300 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-4 sm:mb-5 backdrop-blur-md max-w-full">
          <Sparkles className="w-3.5 h-3.5 text-gold-400 flex-shrink-0 animate-spin" style={{ animationDuration: '8s' }} />
          <span className="truncate">NIFTY TREND LOCK™ INTELLIGENCE</span>
        </div>

        {/* Main Headline - Fully visible on initial render */}
        <h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white max-w-4xl leading-tight sm:leading-[1.12] break-words">
          PRECISION MEETS{" "}
          <span className="shimmer-text">MARKET INTELLIGENCE.</span>
        </h1>

        {/* Official Tagline */}
        <p className="mt-2.5 sm:mt-3 text-base sm:text-xl font-display font-medium tracking-wide text-gold-300">
          &ldquo;{SITE_CONFIG.tagline}&rdquo;
        </p>

        {/* Short Professional Introduction */}
        <p className="mt-3 sm:mt-4 text-xs sm:text-base md:text-lg text-neutral-300 max-w-2xl font-light leading-relaxed">
          Strategic market analysis, disciplined trading insights, and a community
          built around informed market participation.
        </p>

        {/* Two Prominent CTA Buttons */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <Link
            href="#daily-levels"
            className="w-full sm:w-auto min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-black bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 rounded-xl shadow-gold-glow hover:shadow-gold-subtle hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <span>Explore Trading Insights</span>
            <TrendingUp className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href="#community"
            className="w-full sm:w-auto min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-neutral-200 hover:text-white bg-[#101010]/90 hover:bg-neutral-800 border border-white/15 hover:border-gold-500/40 rounded-xl transition-all duration-200 backdrop-blur-md flex items-center justify-center gap-2"
          >
            <span>Join Our Community</span>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-gold-400" />
          </Link>
        </div>

        {/* Core Principles Mini-Strip */}
        <div className="mt-6 sm:mt-10 flex flex-wrap justify-center items-center gap-3 sm:gap-8 text-[11px] sm:text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="tracking-wider">ANALYSIS</span>
          </div>
          <span className="text-neutral-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="tracking-wider">STRATEGY</span>
          </div>
          <span className="text-neutral-700 hidden sm:inline">•</span>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
            <span className="tracking-wider">RISK MANAGEMENT</span>
          </div>
        </div>
      </div>

      {/* Down Arrow Indicator */}
      <div className="relative z-[2] flex justify-center mt-4 sm:mt-6">
        <Link
          href="#daily-levels"
          aria-label="Scroll to Daily Levels Dashboard"
          className="text-neutral-500 hover:text-gold-400 transition-colors p-2"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </Link>
      </div>
    </section>
  );
}
