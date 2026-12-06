"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Calendar,
  Layers,
  Target,
  ShieldAlert,
  Info,
  Activity,
  Minus,
  RefreshCw,
  Image as ImageIcon,
  FileText,
  AlertTriangle,
} from "lucide-react";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { getFirebaseFirestore } from "@/lib/firebase/client";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { dailyLevelToApi } from "@/lib/firebase/public-mappers";
import type { DailyLevelRecord } from "@/lib/types";

export default function DailyLevels() {
  const [levels, setLevels] = useState<DailyLevelRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedInstrumentFilter, setSelectedInstrumentFilter] = useState<string>("ALL");

  const loadLevels = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const snapshot = await getDocs(
        query(
          collection(getFirebaseFirestore(), FIRESTORE_COLLECTIONS.dailyLevels),
          where("status", "==", "published")
        )
      );
      const publicLevels: DailyLevelRecord[] = snapshot.docs
        .map((document) => dailyLevelToApi(document.id, document.data()))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 30);
      setLevels(publicLevels);
      setSelectedId((prev) => {
        if (prev && publicLevels.some((l) => l.id === prev)) return prev;
        return publicLevels[0]?.id || null;
      });
    } catch (error) {
      setLevels([]);
      setSelectedId(null);
      setLoadError(
        error instanceof Error ? error.message : "Unable to load published daily levels."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLevels();
  }, [loadLevels]);

  const instruments = useMemo(() => {
    const set = new Set<string>();
    levels.forEach((l) => set.add(l.instrument));
    return Array.from(set);
  }, [levels]);

  const filteredLevels = useMemo(() => {
    if (selectedInstrumentFilter === "ALL") return levels;
    return levels.filter((l) => l.instrument === selectedInstrumentFilter);
  }, [levels, selectedInstrumentFilter]);

  const activeLevel = useMemo(() => {
    return (
      filteredLevels.find((l) => l.id === selectedId) ||
      filteredLevels[0] ||
      null
    );
  }, [filteredLevels, selectedId]);

  const formatNum = (num: number | null | undefined) => {
    if (num === null || num === undefined) return null;
    return Number(num).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  };

  return (
    <section
      id="daily-levels"
      aria-label="Client-Published Daily Market Intelligence"
      className="py-10 sm:py-16 lg:py-20 relative bg-background border-t border-white/5 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 pb-4 sm:pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
              <Layers className="w-3.5 h-3.5 flex-shrink-0" />
              <span>AUTHOR-PUBLISHED LEVELS</span>
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              DAILY MARKET INTELLIGENCE
            </h2>
            <p className="mt-2 text-xs sm:text-base text-neutral-400 max-w-2xl font-light">
              Structured trading zones, bias commentary, and risk boundaries published directly by the InfoVibex Edge research desk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeLevel && (
              <>
                <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#151515] border border-white/10 text-[11px] sm:text-xs font-mono text-neutral-300">
                  <Calendar className="w-3 h-3 text-gold-400 flex-shrink-0" />
                  <span>{activeLevel.publication_date}</span>
                </div>
                {activeLevel.updated_at && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-[#151515] border border-white/10 text-[11px] sm:text-xs font-mono text-neutral-300">
                    <Clock className="w-3 h-3 text-gold-400 flex-shrink-0" />
                    <span>
                      Updated{" "}
                      {new Date(activeLevel.updated_at).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      IST
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-bull/10 border border-bull/30 text-bull text-[11px] sm:text-xs font-mono font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-bull" />
                  <span>PUBLISHED</span>
                </div>
              </>
            )}

            <button
              type="button"
              onClick={loadLevels}
              className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-mono text-neutral-300 flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin text-gold-400" : ""}`} />
              <span>Sync</span>
            </button>
          </div>
        </div>

        {/* Independence & Client-Provided Levels Notice */}
        <aside
          aria-label="Client Levels Notice"
          className="mb-6 sm:mb-8 p-3.5 rounded-xl bg-[#111111] border border-gold-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-neutral-300"
        >
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
            <span className="text-[11px] sm:text-xs leading-relaxed">
              <strong className="text-gold-300">MARKET LEVELS:</strong> These levels are manually authored and published by the InfoVibex Edge desk. They are not automated financial recommendations.
            </span>
          </div>
          <span className="self-start sm:self-auto font-mono text-[9px] sm:text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-gold-500/15 text-gold-300 border border-gold-500/30 whitespace-nowrap">
            Educational Study
          </span>
        </aside>

        {loadError && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200"
          >
            Daily levels could not be refreshed: {loadError}
          </div>
        )}

        {/* Instrument & Publication Selector Bar */}
        {levels.length > 0 && (
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSelectedInstrumentFilter("ALL")}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap flex-shrink-0 transition-all ${
                  selectedInstrumentFilter === "ALL"
                    ? "bg-gold-500 text-black"
                    : "bg-[#141414] text-neutral-300 border border-white/10 hover:text-white"
                }`}
              >
                All Instruments ({levels.length})
              </button>
              {instruments.map((inst) => (
                <button
                  key={inst}
                  type="button"
                  onClick={() => {
                    setSelectedInstrumentFilter(inst);
                    const first = levels.find((l) => l.instrument === inst);
                    if (first) setSelectedId(first.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap flex-shrink-0 transition-all ${
                    selectedInstrumentFilter === inst
                      ? "bg-gold-500 text-black"
                      : "bg-[#141414] text-neutral-300 border border-white/10 hover:text-white"
                  }`}
                >
                  {inst}
                </button>
              ))}
            </div>

            {filteredLevels.length > 1 && (
              <select
                value={activeLevel?.id || ""}
                onChange={(e) => setSelectedId(e.target.value)}
                className="px-3 py-2 rounded-xl bg-[#141414] border border-white/15 text-xs font-mono text-white focus:border-gold-500/60 focus:outline-none"
                aria-label="Select published session"
              >
                {filteredLevels.map((lvl) => (
                  <option key={lvl.id} value={lvl.id}>
                    {lvl.publication_date} • {lvl.instrument}
                    {lvl.version > 1 ? ` (v${lvl.version})` : ""}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}

        {/* EMPTY STATE OR LOADING OR PUBLISHED RECORD */}
        {loading ? (
          <div className="p-12 rounded-2xl bg-[#101010] border border-white/10 text-center text-xs font-mono text-neutral-400">
            Loading published trading levels...
          </div>
        ) : !activeLevel ? (
          <div className="p-8 sm:p-12 rounded-2xl bg-[#101010] border border-white/10 text-center max-w-2xl mx-auto space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto text-gold-400">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-display font-bold text-white">
              No Published Trading Levels Available Yet
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              {loadError
                ? `Published levels are currently unavailable: ${loadError}`
                : "There are no published records in the Firestore daily_levels collection yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Top Summary Strip: Instrument + Bias + Strategy Quick Specs */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Instrument Card */}
              <div className="p-5 rounded-2xl bg-[#101010] border border-white/10 shadow-terminal">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-1.5">
                  <span>INSTRUMENT</span>
                  {activeLevel.version > 1 && (
                    <span className="px-1.5 py-0.5 rounded bg-gold-500/15 text-gold-300 text-[10px]">
                      v{activeLevel.version}
                    </span>
                  )}
                </div>
                <div className="text-2xl font-display font-extrabold text-white">
                  {activeLevel.instrument}
                </div>
                <div className="text-xs font-mono text-gold-400 mt-1.5">
                  Session: {activeLevel.publication_date}
                </div>
              </div>

              {/* Market Bias & Commentary */}
              <div
                className={`p-5 rounded-2xl bg-[#101010] border md:col-span-2 flex flex-col justify-between ${
                  activeLevel.market_bias === "Bullish"
                    ? "border-bull/30"
                    : activeLevel.market_bias === "Bearish"
                    ? "border-bear/30"
                    : "border-gold-500/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-neutral-400 uppercase tracking-wider">
                      MARKET DIRECTION &amp; COMMENTARY
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded font-bold text-[10px] border inline-flex items-center gap-1 ${
                        activeLevel.market_bias === "Bullish"
                          ? "bg-bull/20 text-bull border-bull/30"
                          : activeLevel.market_bias === "Bearish"
                          ? "bg-bear/20 text-bear border-bear/30"
                          : "bg-gold-500/20 text-gold-300 border-gold-500/30"
                      }`}
                    >
                      {activeLevel.market_bias === "Bullish" && <TrendingUp className="w-3 h-3" />}
                      {activeLevel.market_bias === "Bearish" && <TrendingDown className="w-3 h-3" />}
                      {activeLevel.market_bias === "Sideways" && <Activity className="w-3 h-3" />}
                      {activeLevel.market_bias === "Neutral" && <Minus className="w-3 h-3" />}
                      <span>{activeLevel.market_bias.toUpperCase()}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
                    {activeLevel.market_commentary ||
                      activeLevel.market_outlook ||
                      "No commentary notes provided for this session."}
                  </p>
                </div>

                {activeLevel.risk_reward && (
                  <div className="mt-3 pt-2.5 border-t border-white/5 text-xs font-mono text-neutral-400 flex items-center gap-2">
                    <span>Planned R:R:</span>
                    <span className="text-gold-300 font-bold">{activeLevel.risk_reward}</span>
                  </div>
                )}
              </div>

              {/* Stop Loss / Invalidation */}
              <div className="p-5 rounded-2xl bg-[#101010] border border-bear/30 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                  <span className="text-neutral-400 uppercase flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-bear" />
                    <span>STOP / INVALIDATION</span>
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="text-xl sm:text-2xl font-mono font-extrabold text-bear">
                    {formatNum(activeLevel.stop_loss) ||
                      formatNum(activeLevel.invalidation_level) ||
                      "Not Specified"}
                  </div>
                  {activeLevel.stop_loss && activeLevel.invalidation_level && (
                    <div className="text-[11px] font-mono text-neutral-400">
                      Invalidation: {formatNum(activeLevel.invalidation_level)}
                    </div>
                  )}
                </div>
                <div className="text-[10px] font-mono text-neutral-500 mt-2">
                  Client-defined risk boundary
                </div>
              </div>
            </div>

            {/* Support & Resistance Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Resistance */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="flex items-center gap-2 text-gold-400 font-mono text-xs uppercase font-bold">
                    <Target className="w-4 h-4" />
                    <span>RESISTANCE LEVELS</span>
                  </span>
                </div>

                {!activeLevel.immediate_resistance &&
                !activeLevel.strong_resistance &&
                (!activeLevel.additional_resistances ||
                  activeLevel.additional_resistances.length === 0) ? (
                  <p className="text-xs font-mono text-neutral-500 py-3">
                    No resistance levels specified for this session.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {activeLevel.immediate_resistance && (
                      <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-gold-400">
                          Immediate Resistance
                        </span>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(activeLevel.immediate_resistance)}
                        </span>
                      </div>
                    )}
                    {activeLevel.strong_resistance && (
                      <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-gold-300">
                          Strong Resistance
                        </span>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(activeLevel.strong_resistance)}
                        </span>
                      </div>
                    )}
                    {(activeLevel.additional_resistances || []).map((res, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-mono font-bold text-gold-300">
                            {res.label || `Resistance ${idx + 3}`}
                          </div>
                          {res.note && (
                            <div className="text-[11px] text-neutral-400 mt-0.5">{res.note}</div>
                          )}
                        </div>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(res.value)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Support */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="flex items-center gap-2 text-bull font-mono text-xs uppercase font-bold">
                    <ShieldAlert className="w-4 h-4" />
                    <span>SUPPORT LEVELS</span>
                  </span>
                </div>

                {!activeLevel.immediate_support &&
                !activeLevel.strong_support &&
                (!activeLevel.additional_supports ||
                  activeLevel.additional_supports.length === 0) ? (
                  <p className="text-xs font-mono text-neutral-500 py-3">
                    No support levels specified for this session.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {activeLevel.immediate_support && (
                      <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-bull">
                          Immediate Support
                        </span>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(activeLevel.immediate_support)}
                        </span>
                      </div>
                    )}
                    {activeLevel.strong_support && (
                      <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-emerald-300">
                          Strong Support
                        </span>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(activeLevel.strong_support)}
                        </span>
                      </div>
                    )}
                    {(activeLevel.additional_supports || []).map((sup, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-xs font-mono font-bold text-bull">
                            {sup.label || `Support ${idx + 3}`}
                          </div>
                          {sup.note && (
                            <div className="text-[11px] text-neutral-400 mt-0.5">{sup.note}</div>
                          )}
                        </div>
                        <span className="text-base sm:text-lg font-mono font-bold text-white">
                          {formatNum(sup.value)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Entry Zone & Targets */}
            {(activeLevel.entry_zone ||
              activeLevel.target_1 ||
              activeLevel.target_2 ||
              activeLevel.target_3) && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 p-5 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-2">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-400">
                    ENTRY ZONE &amp; EXECUTION STRATEGY
                  </div>
                  <div className="text-lg sm:text-xl font-mono font-extrabold text-white">
                    {activeLevel.entry_zone || "See commentary & outlook notes"}
                  </div>
                  {activeLevel.market_outlook && (
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed pt-2 border-t border-white/5">
                      {activeLevel.market_outlook}
                    </p>
                  )}
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-2.5">
                  <div className="text-xs font-mono uppercase font-bold text-neutral-400">
                    TARGET MILESTONES
                  </div>
                  {[
                    { label: "Target 1", value: activeLevel.target_1 },
                    { label: "Target 2", value: activeLevel.target_2 },
                    { label: "Target 3", value: activeLevel.target_3 },
                  ]
                    .filter((t) => t.value !== null && t.value !== undefined)
                    .map((t) => (
                      <div
                        key={t.label}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#161616] text-xs font-mono"
                      >
                        <span className="text-neutral-400">{t.label}</span>
                        <span className="text-bull font-bold">{formatNum(t.value)}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Additional Desk Notes & Optional Reference Chart */}
            {(activeLevel.important_observations ||
              activeLevel.market_conditions ||
              activeLevel.risk_management_notes ||
              activeLevel.additional_instructions ||
              activeLevel.reference_image_url) && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-4">
                <div className="text-xs font-mono uppercase font-bold text-gold-400">
                  ADDITIONAL OBSERVATIONS &amp; RISK GOVERNANCE NOTES
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {activeLevel.important_observations && (
                    <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5">
                      <div className="font-mono text-[10px] text-neutral-400 uppercase mb-1">
                        Important Observations
                      </div>
                      <p className="text-neutral-200 leading-relaxed">
                        {activeLevel.important_observations}
                      </p>
                    </div>
                  )}
                  {activeLevel.market_conditions && (
                    <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5">
                      <div className="font-mono text-[10px] text-neutral-400 uppercase mb-1">
                        Market Conditions
                      </div>
                      <p className="text-neutral-200 leading-relaxed">
                        {activeLevel.market_conditions}
                      </p>
                    </div>
                  )}
                  {activeLevel.risk_management_notes && (
                    <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5">
                      <div className="font-mono text-[10px] text-neutral-400 uppercase mb-1 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>Risk Management Notes</span>
                      </div>
                      <p className="text-neutral-200 leading-relaxed">
                        {activeLevel.risk_management_notes}
                      </p>
                    </div>
                  )}
                  {activeLevel.additional_instructions && (
                    <div className="p-3.5 rounded-xl bg-[#161616] border border-white/5">
                      <div className="font-mono text-[10px] text-neutral-400 uppercase mb-1">
                        Additional Instructions
                      </div>
                      <p className="text-neutral-200 leading-relaxed">
                        {activeLevel.additional_instructions}
                      </p>
                    </div>
                  )}
                </div>

                {activeLevel.reference_image_url && (
                  <div className="pt-2">
                    <div className="text-[11px] font-mono text-neutral-400 mb-2 flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
                      <span>Desk Reference Chart</span>
                    </div>
                    <a
                      href={activeLevel.reference_image_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-xl overflow-hidden border border-white/10 hover:border-gold-500/40 transition-all"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activeLevel.reference_image_url}
                        alt={`${activeLevel.instrument} Desk Reference Chart`}
                        className="w-full max-h-[360px] object-contain bg-black"
                      />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
