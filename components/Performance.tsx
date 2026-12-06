"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  Filter,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { getFirebaseFirestore } from "@/lib/firebase/client";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { dailyLevelToApi } from "@/lib/firebase/public-mappers";
import type { DailyLevelRecord } from "@/lib/types";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type OutcomeStatus = "successful" | "unsuccessful";
type PerformanceFilter = "ALL" | OutcomeStatus;

interface MappingRecord {
  id: string;
  publication_date: string;
  instrument: string;
  market_bias: string;
  entry_zone: string | null;
  risk_reward: string | null;
  outcome_status: OutcomeStatus;
  actual_outcome: string | null;
  result_points: number | null;
  realized_return_pct: number | null;
}

function isSettledMapping(
  record: DailyLevelRecord
): record is DailyLevelRecord & { outcome_status: OutcomeStatus } {
  return (
    record.outcome_status === "successful" ||
    record.outcome_status === "unsuccessful"
  );
}

interface MonthlyReturn {
  month: string;
  returnPct: number;
}

function calculateMonthlyReturns(records: MappingRecord[]): MonthlyReturn[] {
  const grouped = new Map<string, number[]>();
  for (const record of records) {
    if (record.realized_return_pct === null) continue;
    const month = record.publication_date.slice(0, 7);
    const returns = grouped.get(month) || [];
    returns.push(record.realized_return_pct);
    grouped.set(month, returns);
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-12)
    .map(([month, returns]) => ({
      month: new Intl.DateTimeFormat("en", {
        month: "short",
        year: "2-digit",
        timeZone: "UTC",
      }).format(new Date(`${month}-01T00:00:00Z`)),
      returnPct:
        (returns.reduce((balance, value) => balance * (1 + value / 100), 1) - 1) *
        100,
    }));
}

function calculateCumulativeReturn(records: MappingRecord[]): number {
  return (
    records
      .filter((record) => record.realized_return_pct !== null)
      .sort((a, b) => a.publication_date.localeCompare(b.publication_date))
      .reduce(
        (balance, record) => balance * (1 + (record.realized_return_pct || 0) / 100),
        1
      ) *
      100 -
    100
  );
}

export default function Performance() {
  const [records, setRecords] = useState<MappingRecord[]>([]);
  const [filter, setFilter] = useState<PerformanceFilter>("ALL");
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const snapshot = await getDocs(
        query(
          collection(getFirebaseFirestore(), FIRESTORE_COLLECTIONS.dailyLevels),
          where("status", "==", "published")
        )
      );
      const mappings: MappingRecord[] = snapshot.docs
        .map((document) => dailyLevelToApi(document.id, document.data()))
        .filter(isSettledMapping)
        .sort((a, b) => b.publication_date.localeCompare(a.publication_date))
        .map((record) => ({
          id: record.id,
          publication_date: record.publication_date,
          instrument: record.instrument,
          market_bias: record.market_bias,
          entry_zone: record.entry_zone,
          risk_reward: record.risk_reward,
          outcome_status: record.outcome_status,
          actual_outcome: record.actual_outcome,
          result_points: record.result_points,
          realized_return_pct: record.realized_return_pct,
        }));
      setRecords(mappings);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load mapping history."
      );
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setIsMounted(true);
    void loadRecords();
  }, [loadRecords]);

  const filteredRecords = useMemo(
    () => {
      if (filter !== "ALL") {
        return records
          .filter((record) => record.outcome_status === filter)
          .slice(0, 10);
      }

      return (["successful", "unsuccessful"] as const)
        .flatMap((status) =>
          records
            .filter((record) => record.outcome_status === status)
            .slice(0, 10)
        )
        .sort((a, b) => b.publication_date.localeCompare(a.publication_date));
    },
    [filter, records]
  );
  const monthlyReturns = useMemo(
    () => calculateMonthlyReturns(records),
    [records]
  );
  const successCount = records.filter(
    (record) => record.outcome_status === "successful"
  ).length;
  const successRate = records.length
    ? ((successCount / records.length) * 100).toFixed(1)
    : null;
  const totalPoints = records.reduce(
    (sum, record) => sum + (record.result_points || 0),
    0
  );
  const pointsRecorded = records.some((record) => record.result_points !== null);
  const returnRecords = records.filter(
    (record) => record.realized_return_pct !== null
  );
  const cumulativeReturn = calculateCumulativeReturn(returnRecords);

  return (
    <section
      id="performance"
      aria-label="Historical mapping performance"
      className="py-10 sm:py-16 lg:py-20 bg-background-alt relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-3">
            <BarChart3 className="w-3.5 h-3.5 flex-shrink-0" />
            <span>HISTORICAL MAPPING AUDIT</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            THE NIFTY TREND LOCK
          </h2>
          <p className="mt-2 text-base sm:text-lg font-display text-gold-300 tracking-wider">
            Structure. Strategy. Precision.
          </p>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Published market mappings and their recorded outcomes, maintained by the research desk.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-10">
          {[
            {
              label: "Settled Mappings",
              value: String(records.length),
              detail: "Published outcomes",
              color: "text-white",
            },
            {
              label: "Success Rate",
              value: successRate === null ? "--" : `${successRate}%`,
              detail: records.length ? `${successCount} successful` : "No results recorded",
              color: "text-bull",
            },
            {
              label: "Cumulative Return",
              value: returnRecords.length ? `${cumulativeReturn >= 0 ? "+" : ""}${cumulativeReturn.toFixed(2)}%` : "--",
              detail: returnRecords.length ? "Compounded from recorded returns" : "No returns recorded",
              color: cumulativeReturn >= 0 ? "text-gold-400" : "text-bear",
            },
            {
              label: "Net Points",
              value: pointsRecorded ? `${totalPoints >= 0 ? "+" : ""}${totalPoints.toLocaleString("en-IN")}` : "--",
              detail: "Where entered by the desk",
              color: totalPoints >= 0 ? "text-white" : "text-bear",
            },
          ].map((metric) => (
            <div key={metric.label} className="p-3.5 sm:p-5 rounded-2xl bg-[#101010] border border-white/10">
              <span className="text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                {metric.label}
              </span>
              <div className={`text-2xl sm:text-4xl font-display font-black mt-1.5 ${metric.color}`}>
                {metric.value}
              </div>
              <p className="text-[10px] sm:text-[11px] text-neutral-500 font-mono mt-1 truncate">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-[#101010] border border-white/10 mb-8 sm:mb-10 shadow-terminal">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-gold-400 uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                <span>RECORDED MONTHLY RETURNS</span>
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white mt-1">
                Monthly Return Profile (%)
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <span className="w-2.5 h-2.5 rounded bg-gold-500 inline-block flex-shrink-0" />
              <span>Compounded realized return</span>
            </div>
          </div>

          <div className="w-full min-h-[260px] h-[260px] sm:h-[300px] relative">
            {loading ? (
              <div className="w-full h-full flex items-center justify-center text-xs font-mono text-neutral-400">
                Loading recorded outcomes...
              </div>
            ) : monthlyReturns.length && isMounted ? (
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={240}>
                <BarChart data={monthlyReturns} margin={{ top: 15, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                  <XAxis dataKey="month" stroke="#555" tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }} tickLine={false} />
                  <YAxis stroke="#555" tick={{ fill: "#888", fontSize: 10, fontFamily: "monospace" }} unit="%" tickLine={false} axisLine={false} />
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
                    formatter={(value) => [`${Number(value).toFixed(2)}%`, "Monthly Return"]}
                  />
                  <Bar dataKey="returnPct" radius={[4, 4, 0, 0]}>
                    {monthlyReturns.map((entry) => (
                      <Cell key={entry.month} fill={entry.returnPct >= 0 ? "#D4AF37" : "#EA3943"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#141414] rounded-xl border border-white/5 px-4 text-center">
                <span className="text-xs font-mono text-neutral-400">
                  No verified return data is available yet. Add settled outcomes to published Firestore daily levels to populate this audit.
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[#101010] border border-white/10 overflow-hidden shadow-terminal">
          <div className="p-4 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-white">
                Historical Mappings Audit Log
              </h3>
              <p className="text-xs text-neutral-400">
                Latest 10 successful and latest 10 unsuccessful mappings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 bg-[#181818] p-1 rounded-xl border border-white/10 max-w-full">
              <span className="text-xs text-neutral-500 px-1.5 flex items-center gap-1">
                <Filter className="w-3 h-3 flex-shrink-0" />
                <span className="hidden sm:inline">Filter:</span>
              </span>
              {([
                ["ALL", `All (${records.length})`],
                ["successful", `Successful (${successCount})`],
                ["unsuccessful", `Unsuccessful (${records.length - successCount})`],
              ] as [PerformanceFilter, string][]).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg transition-all ${
                    filter === value
                      ? "bg-gold-500 text-black shadow-sm"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={loadRecords}
                aria-label="Refresh mapping history"
                className="p-1.5 text-neutral-400 hover:text-white"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto w-full no-scrollbar">
            <table className="w-full text-left text-xs font-mono min-w-[640px]">
              <thead className="bg-[#151515] text-neutral-400 uppercase tracking-wider text-[10px] sm:text-[11px] border-b border-white/5">
                <tr>
                  <th className="py-3 px-3 sm:px-6">Date</th>
                  <th className="py-3 px-3">Instrument</th>
                  <th className="py-3 px-3">Bias</th>
                  <th className="py-3 px-3">Planned Zone</th>
                  <th className="py-3 px-3">Actual Outcome</th>
                  <th className="py-3 px-3">Points</th>
                  <th className="py-3 px-3">Return</th>
                  <th className="py-3 px-3 sm:px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-neutral-200">
                {filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-3 sm:px-6 text-neutral-400 whitespace-nowrap">{record.publication_date}</td>
                    <td className="py-3.5 px-3 font-bold text-white whitespace-nowrap">{record.instrument}</td>
                    <td className="py-3.5 px-3 whitespace-nowrap">{record.market_bias}</td>
                    <td className="py-3.5 px-3 text-neutral-300 whitespace-nowrap">{record.entry_zone || "--"}</td>
                    <td className="py-3.5 px-3 text-neutral-300">{record.actual_outcome || "--"}</td>
                    <td className="py-3.5 px-3 whitespace-nowrap font-bold">
                      {record.result_points === null ? "--" : `${record.result_points > 0 ? "+" : ""}${record.result_points}`}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap font-bold">
                      {record.realized_return_pct === null ? "--" : `${record.realized_return_pct > 0 ? "+" : ""}${record.realized_return_pct}%`}
                    </td>
                    <td className="py-3.5 px-3 sm:px-6 text-right whitespace-nowrap">
                      {record.outcome_status === "successful" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-bull/15 text-bull text-[10px] font-bold border border-bull/30">
                          <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                          SUCCESSFUL
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-bear/15 text-bear text-[10px] font-bold border border-bear/30">
                          <XCircle className="w-3 h-3 flex-shrink-0" />
                          STOPPED
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!loading && filteredRecords.length === 0 && (
            <div className="p-8 text-center text-xs font-mono text-neutral-400">
              No settled mappings match this filter. Add a verified outcome to a published Firestore daily level.
            </div>
          )}
          <div className="p-3 sm:p-4 bg-[#141414] border-t border-white/5 text-center text-[10px] sm:text-[11px] font-mono text-neutral-400">
            Showing {filteredRecords.length} mappings (up to 10 per outcome)
          </div>
        </div>
      </div>
    </section>
  );
}
