"use client";

import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  AlertTriangle,
  Clock,
  Calendar,
  Layers,
  Target,
  ShieldAlert,
  ArrowUpRight,
  Info,
  Maximize2,
  Lock,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { DEMO_DAILY_LEVELS, DEMO_INTRADAY_CHART } from "@/lib/demo-data";

export default function DailyLevels() {
  const [activeTab, setActiveTab] = useState<"levels" | "chart" | "analysis">("levels");
  const [isMounted, setIsMounted] = useState(false);
  const data = DEMO_DAILY_LEVELS;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      id="daily-levels"
      aria-label="Daily Market Intelligence Dashboard"
      className="py-10 sm:py-16 lg:py-20 relative bg-background border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 pb-4 sm:pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
              <Layers className="w-3.5 h-3.5 flex-shrink-0" />
              <span>TRADING TERMINAL INTELLIGENCE</span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              DAILY MARKET INTELLIGENCE
            </h2>
            <p className="mt-2 text-xs sm:text-base text-neutral-400 max-w-2xl font-light">
              Stay informed with structured market levels, tactical bias, and quantitative
              trading perspectives.
            </p>
          </div>

          {/* Timestamp & Status Pill - Wraps cleanly on mobile */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#151515] border border-white/10 text-[11px] sm:text-xs font-mono text-neutral-300">
              <Calendar className="w-3 h-3 text-neutral-400 flex-shrink-0" />
              <span>{data.sessionDate}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#151515] border border-white/10 text-[11px] sm:text-xs font-mono text-neutral-300">
              <Clock className="w-3 h-3 text-neutral-400 flex-shrink-0" />
              <span>{data.lastUpdated}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-bull/10 border border-bull/30 text-bull text-[11px] sm:text-xs font-mono font-bold tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-bull animate-ping" />
              <span>PUBLISHED</span>
            </div>
          </div>
        </div>

        {/* DEMO NOTICE CALLOUT */}
        <aside aria-label="Demo Disclaimer" className="mb-6 sm:mb-8 p-3 sm:p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-amber-200">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <span className="text-[11px] sm:text-xs leading-relaxed">
              <strong>ILLUSTRATIVE DEMO DATA:</strong> All price targets, bias criteria, and support/resistance zones are synthetic placeholders for technical layout demonstration. Not financial advice.
            </span>
          </div>
          <span className="self-start sm:self-auto font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 whitespace-nowrap">
            Concept Demo
          </span>
        </aside>

        {/* Top Ticker Overview Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {/* Spot Index Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/30 transition-all shadow-terminal">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-1.5">
              <span className="tracking-wider uppercase">{data.instrument}</span>
              <span className="px-1.5 py-0.5 rounded bg-white/5 text-[10px]">NSE SPOT</span>
            </div>
            <div className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
              {data.spotPrice}
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 text-xs font-mono font-semibold text-bull">
              <TrendingUp className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{data.spotChange}</span>
              <span>({data.spotChangePercent})</span>
            </div>
          </div>

          {/* Market Bias Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#101010] border border-bull/30 shadow-bull-glow md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="text-neutral-400 tracking-wider uppercase">
                  SESSION BIAS CRITERIA
                </span>
                <span className="px-2 py-0.5 rounded bg-bull/20 text-bull font-bold text-[10px] sm:text-[11px] tracking-wider border border-bull/30">
                  {data.marketBias}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-200 leading-snug">
                {data.biasCondition}
              </p>
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap gap-2 sm:gap-4 text-[11px] sm:text-xs font-mono text-neutral-400">
              {data.keyPivots.map((p) => (
                <div key={p.label} className="flex items-center gap-1">
                  <span className="text-neutral-500">{p.label}:</span>
                  <span className="text-neutral-200 font-semibold">{p.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Invalidation / Stop Loss Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#101010] border border-bear/30 shadow-bear-glow flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono mb-1.5">
              <span className="text-neutral-400 tracking-wider uppercase flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-bear flex-shrink-0" />
                <span>INVALIDATION ANCHOR</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-bear/20 text-bear text-[10px] font-bold">
                STRICT
              </span>
            </div>
            <div className="text-2xl font-mono font-extrabold text-bear">
              {data.stopLoss.level}
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-400 font-mono mt-1">
              15m close below invalidates structure
            </p>
          </div>
        </div>

        {/* Tab Controls (Levels / Intraday Chart / Outlook) - Horizontally scrollable without breaking mobile layout */}
        <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar w-full min-w-0">
          <button
            type="button"
            onClick={() => setActiveTab("levels")}
            className={`px-3 sm:px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap flex-shrink-0 min-h-[38px] ${
              activeTab === "levels"
                ? "bg-gold-500/20 text-gold-300 border border-gold-500/40"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Tactical Levels Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("chart")}
            className={`px-3 sm:px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap flex-shrink-0 min-h-[38px] ${
              activeTab === "chart"
                ? "bg-gold-500/20 text-gold-300 border border-gold-500/40"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Intraday Curve & Levels Overlay
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("analysis")}
            className={`px-3 sm:px-4 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap flex-shrink-0 min-h-[38px] ${
              activeTab === "analysis"
                ? "bg-gold-500/20 text-gold-300 border border-gold-500/40"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            Market Outlook & Order Flow
          </button>
        </div>

        {/* Tab 1: Tactical Levels Matrix */}
        {activeTab === "levels" && (
          <div className="space-y-6">
            {/* Grid for Support & Resistance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Resistance Levels Card */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/30 transition-all">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-gold-400 font-mono text-xs uppercase font-bold tracking-wider">
                    <Target className="w-4 h-4 text-gold-400" />
                    <span>KEY RESISTANCE LEVELS (EXPANSION)</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">BULL TARGETS</span>
                </div>
                <div className="space-y-3.5">
                  {data.resistanceLevels.map((res, index) => (
                    <div
                      key={res.label}
                      className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-gold-400">
                            {res.label}
                          </span>
                          {index === 0 && (
                            <span className="px-1.5 py-0.2 rounded bg-gold-500/20 text-gold-300 text-[10px] font-mono">
                              Breakout Level
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-neutral-400 mt-1">{res.note}</div>
                      </div>
                      <div className="text-lg font-mono font-bold text-white tracking-wider">
                        {res.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Support Levels Card */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10 hover:border-gold-500/30 transition-all">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 text-bull font-mono text-xs uppercase font-bold tracking-wider">
                    <ShieldAlert className="w-4 h-4 text-bull" />
                    <span>KEY SUPPORT LEVELS (DEMAND)</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">DEFENSIVE FLOORS</span>
                </div>
                <div className="space-y-3.5">
                  {data.supportLevels.map((sup, index) => (
                    <div
                      key={sup.label}
                      className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-bull">
                            {sup.label}
                          </span>
                          {index === 0 && (
                            <span className="px-1.5 py-0.2 rounded bg-bull/20 text-bull text-[10px] font-mono">
                              Primary Anchor
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-neutral-400 mt-1">{sup.note}</div>
                      </div>
                      <div className="text-lg font-mono font-bold text-white tracking-wider">
                        {sup.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Entry Zones and Targets Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Entry Zones */}
              <div className="md:col-span-2 p-6 rounded-2xl bg-[#101010] border border-white/10">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                  <span className="text-xs font-mono uppercase font-bold tracking-wider text-neutral-300">
                    RECOMMENDED EXECUTION ENTRY ZONES
                  </span>
                  <span className="text-[11px] font-mono text-neutral-500">DISCIPLINED PULLBACKS</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.entryZones.map((entry) => (
                    <div
                      key={entry.title}
                      className="p-4 rounded-xl bg-[#161616] border border-white/5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs font-bold text-gold-300">{entry.title}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-bull/20 text-bull">
                            {entry.bias}
                          </span>
                        </div>
                        <div className="text-lg font-mono font-extrabold text-white mb-2">
                          {entry.range}
                        </div>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          {entry.rationale}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Profit Targets Progression */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                    <span className="text-xs font-mono uppercase font-bold tracking-wider text-neutral-300">
                      PROFIT MILESTONES
                    </span>
                    <span className="text-[10px] font-mono text-gold-400">R:R SCALING</span>
                  </div>
                  <div className="space-y-3">
                    {data.targetLevels.map((t, index) => (
                      <div
                        key={t.label}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#161616] text-xs font-mono"
                      >
                        <span className="text-neutral-400 font-medium">{t.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">{t.value}</span>
                          {t.hit ? (
                            <span className="px-1.5 py-0.5 rounded bg-bull/20 text-bull text-[9px] font-bold">
                              ACHIEVED
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400 text-[9px]">
                              PENDING
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
                  <span>Target Scaling Rule:</span>
                  <span className="text-gold-300">Trail 50% at T1</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Intraday Curve & Levels Overlay (Recharts) */}
        {activeTab === "chart" && (
          <div className="p-4 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
              <div>
                <h3 className="text-base sm:text-lg font-display font-bold text-white">
                  Intraday Price Trajectory & Critical Level Confluence
                </h3>
                <p className="text-xs text-neutral-400 font-light mt-0.5">
                  Illustrative session progression demonstrating price respect of S1 (24,380) and extension into R1/R2.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-gold-400">
                  <span className="w-2.5 h-0.5 bg-gold-400 flex-shrink-0" /> R1: 24,510
                </span>
                <span className="flex items-center gap-1.5 text-bull">
                  <span className="w-2.5 h-0.5 bg-bull flex-shrink-0" /> S1: 24,380
                </span>
                <span className="flex items-center gap-1.5 text-white">
                  <span className="w-2.5 h-2 rounded bg-gold-500/30 flex-shrink-0" /> Price
                </span>
              </div>
            </div>

            {/* Recharts Area Chart with Client Mount Guard */}
            <div className="w-full min-h-[260px] h-[260px] sm:h-[320px] relative">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={240}>
                  <AreaChart
                    data={DEMO_INTRADAY_CHART}
                    margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="time"
                      stroke="#555"
                      tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }}
                      interval="preserveStartEnd"
                      tickLine={false}
                    />
                    <YAxis
                      domain={[24350, 24650]}
                      stroke="#555"
                      tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }}
                      orientation="right"
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#161616",
                        borderColor: "rgba(212,175,55,0.3)",
                        borderRadius: "8px",
                        color: "#fff",
                        fontFamily: "monospace",
                        fontSize: "11px",
                      }}
                    />
                    <ReferenceLine
                      y={24510}
                      stroke="#D4AF37"
                      strokeDasharray="4 4"
                      label={{
                        value: "R1 (24,510)",
                        fill: "#D4AF37",
                        fontSize: 10,
                        position: "insideTopLeft",
                      }}
                    />
                    <ReferenceLine
                      y={24380}
                      stroke="#16C784"
                      strokeDasharray="4 4"
                      label={{
                        value: "S1 (24,380)",
                        fill: "#16C784",
                        fontSize: 10,
                        position: "insideBottomLeft",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke="#D4AF37"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#priceGradient)"
                      isAnimationActive={true}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#141414] rounded-xl border border-white/5">
                  <span className="text-xs font-mono text-gold-400 animate-pulse">
                    Loading intraday chart visualization...
                  </span>
                </div>
              )}
            </div>
            <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-neutral-500">
              <span>Resolution: 15-minute simulated intervals</span>
              <span>09:15 AM - 03:30 PM IST</span>
            </div>
          </div>
        )}

        {/* Tab 3: Market Outlook & Order Flow Commentary */}
        {activeTab === "analysis" && (
          <div className="p-6 rounded-2xl bg-[#101010] border border-white/10">
            <h3 className="text-xl font-display font-bold text-white mb-3">
              Strategic Market Outlook & Order Flow Breakdown
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
              {data.marketOutlook}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                <span className="text-[11px] font-mono text-neutral-500 uppercase">
                  FII / DII Bias
                </span>
                <div className="text-base font-bold text-bull mt-1">Net Buyers (+1,450 Cr)</div>
                <div className="text-[11px] text-neutral-400 mt-1">Institutional cash inflow</div>
              </div>
              <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                <span className="text-[11px] font-mono text-neutral-500 uppercase">
                  Option Skew (PCR)
                </span>
                <div className="text-base font-bold text-white mt-1">1.28 Ratio</div>
                <div className="text-[11px] text-bull mt-1">Put writing dominance</div>
              </div>
              <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                <span className="text-[11px] font-mono text-neutral-500 uppercase">
                  India VIX Volatility
                </span>
                <div className="text-base font-bold text-bull mt-1">12.45 (-3.2%)</div>
                <div className="text-[11px] text-neutral-400 mt-1">Calm premium regime</div>
              </div>
              <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                <span className="text-[11px] font-mono text-neutral-500 uppercase">
                  Weekly Expiry Trend
                </span>
                <div className="text-base font-bold text-gold-400 mt-1">Expansion Cycle</div>
                <div className="text-[11px] text-neutral-400 mt-1">Breakout above 24,500 CE</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
