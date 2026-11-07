"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  ShieldCheck,
  TrendingUp,
  Filter,
  CheckCircle2,
  XCircle,
  HelpCircle,
  BarChart3,
  Calendar,
  Layers,
  ArrowUpRight,
  Info,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  DEMO_PERFORMANCE_RECORDS,
  DEMO_MONTHLY_PERFORMANCE,
  HistoricalPerformanceRecord,
} from "@/lib/demo-data";

export default function Performance() {
  const [filter, setFilter] = useState<"ALL" | "SUCCESS" | "UNSUCCESSFUL">("ALL");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredRecords = useMemo(() => {
    if (filter === "ALL") return DEMO_PERFORMANCE_RECORDS;
    return DEMO_PERFORMANCE_RECORDS.filter((r) => r.status === filter);
  }, [filter]);

  // Derived metrics from the demo dataset
  const totalRecords = DEMO_PERFORMANCE_RECORDS.length;
  const successfulRecords = DEMO_PERFORMANCE_RECORDS.filter((r) => r.status === "SUCCESS").length;
  const demoAccuracy = ((successfulRecords / totalRecords) * 100).toFixed(1);

  return (
    <section
      id="performance"
      aria-label="Nifty Trend Lock Performance & Methodology"
      className="py-10 sm:py-16 lg:py-20 bg-background-alt relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-3">
            <BarChart3 className="w-3.5 h-3.5 flex-shrink-0" />
            <span>ANALYTICAL RIGOUR & HISTORICAL AUDIT</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            THE NIFTY TREND LOCK
          </h2>
          <p className="mt-2 text-base sm:text-lg font-display text-gold-300 tracking-wider">
            Structure. Strategy. Precision.
          </p>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            A systematic methodology engineered to isolate high-conviction market regimes,
            filter psychological noise, and enforce disciplined risk-to-reward ratios.
          </p>
        </div>

        {/* Methodology Transparency Disclaimer Banner */}
        <aside aria-label="Methodology Verification Notice" className="mb-8 sm:mb-10 p-4 rounded-2xl bg-[#121212] border border-amber-500/30 text-xs text-neutral-300 shadow-terminal">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <Info className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="text-[11px] sm:text-xs leading-relaxed">
                <span className="text-amber-300 font-bold uppercase font-mono tracking-wider mr-1.5">
                  TRANSPARENT METHODOLOGY NOTE:
                </span>
                The performance statistics, trade table records, and monthly returns presented in this section
                represent a demonstration dataset. Actual operational performance figures must be supplied,
                audited, and verified by the client prior to commercial deployment.
              </div>
            </div>
            <span className="self-start sm:self-auto px-2.5 py-0.5 sm:px-3 sm:py-1 rounded bg-amber-500/20 text-amber-300 text-[9px] sm:text-[10px] font-mono font-bold tracking-widest uppercase border border-amber-500/40 whitespace-nowrap">
              DEMO DATASET
            </span>
          </div>
        </aside>

        {/* Top 4 Benchmark Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-10">
          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#101010] border border-gold-500/30 shadow-gold-subtle">
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider block">
              Demo Accuracy
            </span>
            <div className="text-2xl sm:text-4xl font-display font-black text-white mt-1.5 flex flex-wrap items-baseline gap-1.5">
              <span>{demoAccuracy}%</span>
              <span className="text-[10px] sm:text-xs font-mono text-bull font-bold">
                ({successfulRecords}/{totalRecords})
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-1 truncate">
              10 sample sessions
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#101010] border border-white/10">
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider block">
              Avg Risk / Reward
            </span>
            <div className="text-2xl sm:text-4xl font-display font-black text-gold-400 mt-1.5">
              1 : 3.1
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-1 truncate">
              Min 1:2.0 standard
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#101010] border border-white/10">
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider block">
              Demo Points
            </span>
            <div className="text-2xl sm:text-4xl font-display font-black text-white mt-1.5">
              +2,420
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-1 truncate">
              Cumulative sample
            </p>
          </div>

          <div className="p-3.5 sm:p-5 rounded-2xl bg-[#101010] border border-white/10">
            <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider block">
              Max Drawdown
            </span>
            <div className="text-2xl sm:text-4xl font-display font-black text-bear mt-1.5">
              -3.4%
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-1 truncate">
              Strict 1R cap
            </p>
          </div>
        </div>

        {/* Monthly Performance Chart (Recharts) - Resilient with Client-Only Mount & Explicit Height */}
        <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-[#101010] border border-white/10 mb-8 sm:mb-10 shadow-terminal">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-gold-400 uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                <span>MONTHLY PERFORMANCE OVERVIEW (ILLUSTRATIVE DEMO)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-1">
                Sample Monthly Return Profile (%)
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-2.5 h-2.5 rounded bg-gradient-to-t from-gold-600 to-gold-400 inline-block flex-shrink-0" />
              <span>Net Monthly Return %</span>
            </div>
          </div>

          {/* Chart Viewport - Explicit min-height and robust fallback */}
          <div className="w-full min-h-[260px] h-[260px] sm:h-[300px] relative">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={240}>
                <BarChart
                  data={DEMO_MONTHLY_PERFORMANCE}
                  margin={{ top: 15, right: 10, left: -20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#555"
                    tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }}
                    interval={0}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#555"
                    tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }}
                    unit="%"
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.04)" }}
                    contentStyle={{
                      backgroundColor: "#161616",
                      borderColor: "rgba(212,175,55,0.3)",
                      borderRadius: "8px",
                      color: "#fff",
                      fontFamily: "monospace",
                      fontSize: "11px",
                    }}
                    formatter={(value: any) => [`+${value}%`, "Monthly Net Return"]}
                  />
                  <Bar
                    dataKey="returnPct"
                    radius={[4, 4, 0, 0]}
                    isAnimationActive={true}
                    animationDuration={600}
                  >
                    {DEMO_MONTHLY_PERFORMANCE.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.returnPct >= 20 ? "#D4AF37" : "#B8860B"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#141414] rounded-xl border border-white/5">
                <span className="text-xs font-mono text-gold-400 animate-pulse">
                  Loading performance metrics chart...
                </span>
              </div>
            )}
          </div>
          <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-3 text-right">
            Hypothetical demo returns compiled for interface preview.
          </p>
        </div>

        {/* Historical Performance Table with Filter Controls */}
        <div className="rounded-2xl bg-[#101010] border border-white/10 overflow-hidden shadow-terminal">
          {/* Table Toolbar */}
          <div className="p-4 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-white">
                Historical Mappings Audit Log
              </h3>
              <p className="text-xs text-neutral-400">
                Granular trade setups mapped before market execution with recorded outcomes.
              </p>
            </div>

            {/* Filter Buttons - Wrap cleanly on mobile */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#181818] p-1 rounded-xl border border-white/10 max-w-full">
              <span className="text-xs text-neutral-500 px-1.5 flex items-center gap-1">
                <Filter className="w-3 h-3 flex-shrink-0" />
                <span className="hidden sm:inline">Filter:</span>
              </span>
              <button
                type="button"
                onClick={() => setFilter("ALL")}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
                  filter === "ALL"
                    ? "bg-gold-500 text-black shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                All ({totalRecords})
              </button>
              <button
                type="button"
                onClick={() => setFilter("SUCCESS")}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
                  filter === "SUCCESS"
                    ? "bg-bull text-black shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Won ({successfulRecords})
              </button>
              <button
                type="button"
                onClick={() => setFilter("UNSUCCESSFUL")}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
                  filter === "UNSUCCESSFUL"
                    ? "bg-bear text-white shadow-sm"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Lost ({totalRecords - successfulRecords})
              </button>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto w-full no-scrollbar">
            <table className="w-full text-left text-xs font-mono min-w-[640px]">
              <thead className="bg-[#151515] text-neutral-400 uppercase tracking-wider text-[10px] sm:text-[11px] border-b border-white/5">
                <tr>
                  <th className="py-3 px-3 sm:px-6">Date</th>
                  <th className="py-3 px-3">Instrument</th>
                  <th className="py-3 px-3">Predicted</th>
                  <th className="py-3 px-3">Planned Zone</th>
                  <th className="py-3 px-3">Actual Outcome</th>
                  <th className="py-3 px-3">Result</th>
                  <th className="py-3 px-3">R:R</th>
                  <th className="py-3 px-3 sm:px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-neutral-200">
                {filteredRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3.5 px-3 sm:px-6 text-neutral-400 whitespace-nowrap">
                      {rec.date}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-white whitespace-nowrap">
                      {rec.instrument}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      {rec.predictedDirection === "BULLISH" ? (
                        <span className="px-2 py-0.5 rounded bg-bull/15 text-bull border border-bull/30 font-bold text-[10px]">
                          BULLISH
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-bear/15 text-bear border border-bear/30 font-bold text-[10px]">
                          BEARISH
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 text-neutral-300 whitespace-nowrap">
                      {rec.entryZone}
                    </td>
                    <td className="py-3.5 px-3 text-neutral-300">
                      {rec.actualOutcome}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap font-bold">
                      <span
                        className={
                          rec.resultPoints.startsWith("+")
                            ? "text-bull"
                            : "text-bear"
                        }
                      >
                        {rec.resultPoints}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-gold-400 whitespace-nowrap font-bold">
                      {rec.riskReward}
                    </td>
                    <td className="py-3.5 px-3 sm:px-6 text-right whitespace-nowrap">
                      {rec.status === "SUCCESS" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-bull/15 text-bull text-[10px] font-bold border border-bull/30">
                          <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                          <span>SUCCESS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-bear/15 text-bear text-[10px] font-bold border border-bear/30">
                          <XCircle className="w-3 h-3 flex-shrink-0" />
                          <span>STOPPED</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-3 sm:p-4 bg-[#141414] border-t border-white/5 text-center text-[10px] sm:text-[11px] font-mono text-neutral-400">
            Swipe table horizontally to inspect all metrics • Showing {filteredRecords.length} records
          </div>
        </div>
      </div>
    </section>
  );
}
