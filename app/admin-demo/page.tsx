"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Layers,
  TrendingUp,
  BarChart3,
  Users,
  Settings,
  Mail,
  ArrowLeft,
  ShieldAlert,
  Save,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ExternalLink,
  RefreshCw,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import {
  DEMO_DAILY_LEVELS,
  DEMO_PERFORMANCE_RECORDS,
  DEMO_TRADE_MAPPINGS,
} from "@/lib/demo-data";

export default function AdminDemoPage() {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "daily-levels"
    | "performance"
    | "trade-mappings"
    | "community"
    | "content"
    | "enquiries"
  >("overview");

  // Local demo state for interactions
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Demo daily level state
  const [dailyForm, setDailyForm] = useState({
    spotPrice: "24,420.50",
    marketBias: "STRONGLY BULLISH",
    biasCondition: "Valid as long as index sustains above 24,380 opening pivot",
    s1: "24,380",
    s2: "24,290",
    r1: "24,510",
    r2: "24,620",
    stopLoss: "24,340",
  });

  // Demo community link state
  const [communityLinks, setCommunityLinks] = useState({
    telegram: SITE_CONFIG.community.telegram.url || "https://t.me/infovibextrader_official",
    whatsapp: SITE_CONFIG.community.whatsapp.url || "https://chat.whatsapp.com/sample_invite",
  });

  // Demo hero metrics state
  const [heroStats, setHeroStats] = useState({
    accuracy: "92.5%",
    mappingsCount: "250+",
    membersCount: "10K+",
  });

  // Demo performance records
  const [records, setRecords] = useState(DEMO_PERFORMANCE_RECORDS);

  // New mapping form state
  const [newRecord, setNewRecord] = useState({
    instrument: "NIFTY 50",
    date: "07 Nov 2026",
    direction: "BULLISH",
    entryZone: "24,410 - 24,430",
    outcome: "Target 1 Reached",
    result: "+145 Pts",
    riskReward: "1:2.8",
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleSaveDailyLevels = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Daily Levels updated in local demonstration session!");
  };

  const handleSaveCommunityLinks = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Community channel URLs updated in local demonstration session!");
  };

  const handleSaveHeroStats = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Hero statistics updated in local demonstration session!");
  };

  const handleAddPerformanceRecord = (e: React.FormEvent) => {
    e.preventDefault();
    const created = {
      id: `REC-0${records.length + 1}`,
      date: newRecord.date,
      instrument: newRecord.instrument,
      predictedDirection: newRecord.direction as "BULLISH" | "BEARISH",
      entryZone: newRecord.entryZone,
      actualOutcome: newRecord.outcome,
      resultPoints: newRecord.result,
      riskReward: newRecord.riskReward,
      status: "SUCCESS" as const,
    };
    setRecords([created, ...records]);
    showToast(`New Trade Mapping ${created.id} added to demonstration audit table!`);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-foreground flex flex-col font-sans">
      {/* Top Demo Banner */}
      <div className="bg-gradient-to-r from-amber-950/80 via-yellow-900/40 to-amber-950/80 border-b border-amber-500/30 px-4 py-2.5 text-xs font-mono text-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span>
            <strong>DEMO ADMIN PANEL:</strong> Frontend demonstration only. Modifications update local mock state and do not persist to external servers.
          </span>
        </div>
        <Link
          href="/"
          className="flex items-center gap-1.5 text-white bg-black/40 hover:bg-black/60 px-2.5 py-1 rounded-md border border-amber-500/30 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Live Website</span>
        </Link>
      </div>

      {/* Main Admin Layout */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 bg-[#0e0e0e] border-r border-white/10 p-5 flex flex-col justify-between">
          <div>
            {/* Brand Logo Presentation */}
            <div className="flex items-center gap-3 pb-6 border-b border-white/10">
              <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 bg-gold-500 shadow-gold-subtle flex-shrink-0">
                <Image
                  src={SITE_CONFIG.logoUrl}
                  alt="InfoVibex Logo"
                  width={36}
                  height={36}
                  className="rounded-full object-cover w-full h-full"
                />
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm">
                  {SITE_CONFIG.name}
                </div>
                <div className="text-[10px] font-mono text-gold-400 tracking-wider">
                  MANAGEMENT CONSOLE
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <nav className="mt-6 space-y-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "overview"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Executive Overview</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("daily-levels")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "daily-levels"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Daily Levels Editor</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("performance")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "performance"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Historical Performance</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("trade-mappings")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "trade-mappings"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Trade Mappings Gallery</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("community")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "community"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Community Channel URLs</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("content")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "content"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Website Stats & Copy</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("enquiries")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  activeTab === "enquiries"
                    ? "bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Contact Enquiries Log</span>
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 text-[11px] font-mono text-neutral-500">
            <div>Session Mode: Mock Admin</div>
            <div className="text-neutral-400 mt-1">Version: 1.0.0-PROD</div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
          {/* Toast Notification */}
          {toastMessage && (
            <div className="fixed top-6 right-6 z-50 p-4 rounded-xl bg-gold-500 text-black font-bold text-xs shadow-2xl flex items-center gap-2 animate-bounce">
              <CheckCircle2 className="w-4 h-4" />
              <span>{toastMessage}</span>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                    Trading Authority Administration
                  </h1>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                    Centralized operational dashboard for market levels, performance tracking, and subscriber vetting.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-lg bg-bull/15 text-bull text-xs font-mono font-bold border border-bull/30 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-bull animate-ping" />
                    Market Session Active
                  </span>
                </div>
              </div>

              {/* 4 Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-[#101010] border border-white/10">
                  <span className="text-xs font-mono text-neutral-400">DAILY LEVEL STATUS</span>
                  <div className="text-2xl font-bold text-bull mt-1">LOCKED & PUBLISHED</div>
                  <div className="text-[11px] text-neutral-500 font-mono mt-1">08:45 AM IST Today</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#101010] border border-white/10">
                  <span className="text-xs font-mono text-neutral-400">TREND LOCK WIN RATE</span>
                  <div className="text-2xl font-bold text-white mt-1">{heroStats.accuracy}</div>
                  <div className="text-[11px] text-neutral-500 font-mono mt-1">Audit Benchmark</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#101010] border border-white/10">
                  <span className="text-xs font-mono text-neutral-400">COMMUNITY MEMBERS</span>
                  <div className="text-2xl font-bold text-gold-400 mt-1">{heroStats.membersCount}</div>
                  <div className="text-[11px] text-neutral-500 font-mono mt-1">Network Across Channels</div>
                </div>

                <div className="p-5 rounded-2xl bg-[#101010] border border-white/10">
                  <span className="text-xs font-mono text-neutral-400">PENDING VIP LEADS</span>
                  <div className="text-2xl font-bold text-white mt-1">12 Enquiries</div>
                  <div className="text-[11px] text-neutral-500 font-mono mt-1">In Queue for Vetting</div>
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10">
                <h3 className="text-base font-display font-bold text-white mb-4">
                  Tactical Desk Shortcuts
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    onClick={() => setActiveTab("daily-levels")}
                    className="p-4 rounded-xl bg-[#161616] hover:bg-[#1f1f1f] border border-white/5 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-gold-400">Update Today&apos;s Levels</div>
                    <div className="text-[11px] text-neutral-400 mt-1">Adjust S1/R1 and session bias criteria</div>
                  </button>
                  <button
                    onClick={() => setActiveTab("performance")}
                    className="p-4 rounded-xl bg-[#161616] hover:bg-[#1f1f1f] border border-white/5 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-white">Log Trade Outcome</div>
                    <div className="text-[11px] text-neutral-400 mt-1">Record a closed Nifty Trend Lock mapping</div>
                  </button>
                  <button
                    onClick={() => setActiveTab("community")}
                    className="p-4 rounded-xl bg-[#161616] hover:bg-[#1f1f1f] border border-white/5 text-left transition-all"
                  >
                    <div className="text-xs font-bold text-white">Configure Channels</div>
                    <div className="text-[11px] text-neutral-400 mt-1">Set official Telegram & WhatsApp URLs</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DAILY LEVELS EDITOR */}
          {activeTab === "daily-levels" && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Daily Market Intelligence Editor
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Adjust active session levels for Nifty 50. Changes will reflect in local preview.
                </p>
              </div>

              <form onSubmit={handleSaveDailyLevels} className="p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 mb-1">
                      Current Reference Spot Price
                    </label>
                    <input
                      type="text"
                      value={dailyForm.spotPrice}
                      onChange={(e) => setDailyForm({ ...dailyForm, spotPrice: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 mb-1">
                      Session Market Bias
                    </label>
                    <select
                      value={dailyForm.marketBias}
                      onChange={(e) => setDailyForm({ ...dailyForm, marketBias: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    >
                      <option value="STRONGLY BULLISH">STRONGLY BULLISH</option>
                      <option value="BULLISH">BULLISH</option>
                      <option value="NEUTRAL">NEUTRAL</option>
                      <option value="BEARISH">BEARISH</option>
                      <option value="STRONGLY BEARISH">STRONGLY BEARISH</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    Bias Condition Statement
                  </label>
                  <textarea
                    rows={2}
                    value={dailyForm.biasCondition}
                    onChange={(e) => setDailyForm({ ...dailyForm, biasCondition: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-bull mb-1">
                      Support Level 1 (S1)
                    </label>
                    <input
                      type="text"
                      value={dailyForm.s1}
                      onChange={(e) => setDailyForm({ ...dailyForm, s1: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gold-400 mb-1">
                      Resistance Level 1 (R1)
                    </label>
                    <input
                      type="text"
                      value={dailyForm.r1}
                      onChange={(e) => setDailyForm({ ...dailyForm, r1: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-bull mb-1">
                      Support Level 2 (S2)
                    </label>
                    <input
                      type="text"
                      value={dailyForm.s2}
                      onChange={(e) => setDailyForm({ ...dailyForm, s2: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gold-400 mb-1">
                      Resistance Level 2 (R2)
                    </label>
                    <input
                      type="text"
                      value={dailyForm.r2}
                      onChange={(e) => setDailyForm({ ...dailyForm, r2: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-bear mb-1">
                    Protective Invalidation (Stop Loss)
                  </label>
                  <input
                    type="text"
                    value={dailyForm.stopLoss}
                    onChange={(e) => setDailyForm({ ...dailyForm, stopLoss: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-gold-400 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Demonstration Daily Levels</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: HISTORICAL PERFORMANCE */}
          {activeTab === "performance" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Historical Performance Logger
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Log a simulated completed trade mapping to the audit dataset.
                </p>
              </div>

              {/* Form to Add New Performance Record */}
              <form onSubmit={handleAddPerformanceRecord} className="p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-4 max-w-3xl">
                <h3 className="text-sm font-mono uppercase text-gold-400 font-bold">
                  Log New Trade Mapping Result
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">Instrument</label>
                    <input
                      type="text"
                      value={newRecord.instrument}
                      onChange={(e) => setNewRecord({ ...newRecord, instrument: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">Session Date</label>
                    <input
                      type="text"
                      value={newRecord.date}
                      onChange={(e) => setNewRecord({ ...newRecord, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">Direction</label>
                    <select
                      value={newRecord.direction}
                      onChange={(e) => setNewRecord({ ...newRecord, direction: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    >
                      <option value="BULLISH">BULLISH</option>
                      <option value="BEARISH">BEARISH</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">Planned Entry</label>
                    <input
                      type="text"
                      value={newRecord.entryZone}
                      onChange={(e) => setNewRecord({ ...newRecord, entryZone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">Points Result</label>
                    <input
                      type="text"
                      value={newRecord.result}
                      onChange={(e) => setNewRecord({ ...newRecord, result: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-neutral-400 mb-1">R:R Ratio</label>
                    <input
                      type="text"
                      value={newRecord.riskReward}
                      onChange={(e) => setNewRecord({ ...newRecord, riskReward: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-bull text-black font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:bg-bull/90 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Insert Demonstration Record</span>
                </button>
              </form>

              {/* Current Records Preview */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10">
                <h3 className="text-sm font-mono uppercase text-white font-bold mb-4">
                  Active Demonstration Records ({records.length})
                </h3>
                <div className="space-y-2">
                  {records.slice(0, 5).map((r) => (
                    <div
                      key={r.id}
                      className="p-3 rounded-xl bg-[#161616] border border-white/5 flex items-center justify-between text-xs font-mono"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-neutral-500">{r.id}</span>
                        <span className="font-bold text-white">{r.instrument}</span>
                        <span className="text-neutral-400">{r.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-bull font-bold">{r.resultPoints}</span>
                        <span className="text-gold-400">{r.riskReward}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TRADE MAPPINGS */}
          {activeTab === "trade-mappings" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Trade Mappings Case Studies
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Manage the 6 public technical blueprints displayed on the homepage.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {DEMO_TRADE_MAPPINGS.map((item) => (
                  <div key={item.id} className="p-5 rounded-2xl bg-[#101010] border border-white/10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono mb-2">
                        <span className="text-gold-400">{item.id} • {item.instrument}</span>
                        <span className="text-neutral-400">{item.date}</span>
                      </div>
                      <div className="text-base font-bold text-white mb-1">{item.title}</div>
                      <p className="text-xs text-neutral-400 line-clamp-2">{item.commentary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                      <span className="text-bull font-bold">{item.outcome}</span>
                      <span className="text-neutral-500">Status: Published</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: COMMUNITY CHANNEL URLS */}
          {activeTab === "community" && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Community Destination Links
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Configure official Telegram and WhatsApp VIP URLs.
                </p>
              </div>

              <form onSubmit={handleSaveCommunityLinks} className="p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-5">
                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    Official Telegram Channel URL
                  </label>
                  <input
                    type="url"
                    value={communityLinks.telegram}
                    onChange={(e) => setCommunityLinks({ ...communityLinks, telegram: e.target.value })}
                    placeholder="https://t.me/your_official_channel"
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                  <p className="text-[11px] text-neutral-500 font-mono mt-1">
                    When populated in <code className="text-gold-400">lib/config.ts</code>, joining buttons link immediately.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    WhatsApp VIP Desk URL
                  </label>
                  <input
                    type="url"
                    value={communityLinks.whatsapp}
                    onChange={(e) => setCommunityLinks({ ...communityLinks, whatsapp: e.target.value })}
                    placeholder="https://chat.whatsapp.com/invite_code"
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-gold-400 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Channel Configurations</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 6: WEBSITE CONTENT & STATS */}
          {activeTab === "content" && (
            <div className="space-y-6 max-w-2xl">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Website Hero Statistics & Copy
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Customize demonstration counters displayed below the hero section.
                </p>
              </div>

              <form onSubmit={handleSaveHeroStats} className="p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-5">
                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    Nifty Trend Lock Accuracy Rate
                  </label>
                  <input
                    type="text"
                    value={heroStats.accuracy}
                    onChange={(e) => setHeroStats({ ...heroStats, accuracy: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    Successful Mappings Counter
                  </label>
                  <input
                    type="text"
                    value={heroStats.mappingsCount}
                    onChange={(e) => setHeroStats({ ...heroStats, mappingsCount: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-neutral-300 mb-1">
                    Community Members Reach
                  </label>
                  <input
                    type="text"
                    value={heroStats.membersCount}
                    onChange={(e) => setHeroStats({ ...heroStats, membersCount: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg bg-[#181818] border border-white/10 text-white text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold-500 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-gold-400 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Demonstration Statistics</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: CONTACT ENQUIRIES LOG */}
          {activeTab === "enquiries" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">
                  Contact Enquiries Desk (Simulation)
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Submissions made on the public contact form transmit directly to the Supabase database.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                <strong>SECURITY PROTOCOL NOTE:</strong> In accordance with strict Row-Level Security (RLS) rules, client-side browsers cannot query or read existing database submissions publicly. Live submissions are managed via the private Supabase Dashboard or authenticated server credentials.
              </div>

              {/* Sample simulated queue preview */}
              <div className="p-6 rounded-2xl bg-[#101010] border border-white/10 space-y-3">
                <h3 className="text-xs font-mono uppercase text-neutral-400 font-bold mb-3">
                  Illustrative Enquiries Queue Mockup
                </h3>
                {[
                  {
                    name: "Vikram Singhania",
                    subject: "VIP Membership",
                    email: "vikram.s@quantdesk.in",
                    time: "10 minutes ago",
                    status: "NEW",
                  },
                  {
                    name: "Ananya Iyer",
                    subject: "Trading Community",
                    email: "a.iyer@investorcapital.com",
                    time: "2 hours ago",
                    status: "CONTACTED",
                  },
                  {
                    name: "Rajesh Patel",
                    subject: "Business Collaboration",
                    email: "rajesh@patelsecurities.com",
                    time: "Yesterday",
                    status: "VETTED",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#161616] border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
                  >
                    <div>
                      <div className="font-bold text-white text-sm">{item.name}</div>
                      <div className="text-neutral-400 mt-0.5">{item.email} • {item.subject}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-500">{item.time}</span>
                      <span className="px-2 py-0.5 rounded bg-gold-500/20 text-gold-300 font-bold text-[10px]">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
