"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarDays, RefreshCw } from "lucide-react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { getFirebaseFirestore } from "@/lib/firebase/client";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { marketUpdateToApi } from "@/lib/firebase/public-mappers";
import type { MarketUpdateRecord } from "@/lib/types";

const TRADINGVIEW_MARKETS = [
  {
    name: "BSE SENSEX",
    symbol: "BSE:SENSEX",
    description: "S&P BSE Sensex index",
  },
  {
    name: "USD / INR",
    symbol: "FX_IDC:USDINR",
    description: "U.S. dollar to Indian rupee",
  },
  {
    name: "GOLD",
    symbol: "TVC:GOLD",
    description: "Gold spot, quoted in USD per troy ounce",
  },
] as const;

function tradingViewChartUrl(symbol: string) {
  const params = new URLSearchParams({
    symbol,
    interval: "D",
    hidesidetoolbar: "1",
    symboledit: "0",
    saveimage: "0",
    toolbarbg: "0b0b0b",
    theme: "dark",
    style: "1",
    timezone: "Asia/Kolkata",
    withdateranges: "1",
    hideideas: "1",
    locale: "en",
    allow_symbol_change: "0",
    support_host: "https://www.tradingview.com",
  });
  return `https://www.tradingview.com/widgetembed/?${params.toString()}`;
}

export default function MarketOverview() {
  const [updates, setUpdates] = useState<MarketUpdateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUpdates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const snapshot = await getDocs(
        query(
          collection(getFirebaseFirestore(), FIRESTORE_COLLECTIONS.marketUpdates),
          where("status", "==", "published")
        )
      );
      const publicUpdates: MarketUpdateRecord[] = snapshot.docs
        .map((document) => marketUpdateToApi(document.id, document.data()))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 30);
      setUpdates(publicUpdates);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Market updates are temporarily unavailable.");
      setUpdates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUpdates();
  }, [loadUpdates]);

  return (
    <section
      id="market-overview"
      aria-label="TradingView market data and published market updates"
      className="scroll-mt-24 border-t border-white/5 bg-[#070707] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="space-y-5">
          <div className="border-b border-white/10 pb-4">
            <div className="mb-2 text-[10px] font-mono uppercase tracking-widest text-gold-400 sm:text-xs">
              TradingView · Market data
            </div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              TRADINGVIEW MARKET WATCH
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
              Follow the latest available Sensex, USD/INR, and gold quotes with TradingView charts.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {TRADINGVIEW_MARKETS.map((market) => (
              <article
                key={market.symbol}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#101010]"
              >
                <div className="flex items-start justify-between gap-3 p-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">{market.name}</h3>
                    <p className="mt-1 text-[11px] text-neutral-400">{market.description}</p>
                  </div>
                  <a
                    href={`https://www.tradingview.com/chart/?symbol=${encodeURIComponent(market.symbol)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[10px] font-mono text-gold-300 hover:text-gold-200"
                  >
                    TradingView ↗
                  </a>
                </div>
                <iframe
                  title={`${market.name} TradingView chart`}
                  src={tradingViewChartUrl(market.symbol)}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-[280px] w-full border-0"
                  allowFullScreen
                />
              </article>
            ))}
          </div>
          <p className="text-[10px] leading-relaxed text-neutral-500">
            Quotes are supplied by TradingView and the underlying data providers. Availability and delay may vary by instrument and exchange.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 text-[10px] font-mono uppercase tracking-widest text-gold-400 sm:text-xs">
              Research desk · Manually published
            </div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              MARKET UPDATES
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
              Market context written and published by the InfoVibex Edge research desk.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadUpdates()}
            disabled={loading}
            className="flex items-center gap-2 self-start rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-mono text-neutral-200 disabled:opacity-50 sm:self-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin text-gold-400" : ""}`} />
            Refresh
          </button>
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200">
            {error}
          </p>
        )}

        {loading && updates.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#101010] p-8 text-center text-xs text-neutral-400">
            Loading published market updates...
          </div>
        ) : updates.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {updates.map((update) => (
              <article key={update.id} className="rounded-2xl border border-white/10 bg-[#101010] p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-gold-500/25 bg-gold-500/10 px-2 py-1 text-[9px] font-mono uppercase tracking-wider text-gold-300">
                    {update.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-500">
                    <CalendarDays className="h-3 w-3" />
                    {new Date(update.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                      timeZone: "Asia/Kolkata",
                    })}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{update.title}</h3>
                <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-neutral-300">
                  {update.content}
                </p>
              </article>
            ))}
          </div>
        ) : (
          !error && (
            <div className="rounded-2xl border border-white/10 bg-[#101010] p-8 text-center text-xs text-neutral-400">
              No published updates found. Add a document to the Firestore market_updates collection with status set to published.
            </div>
          )
        )}
      </div>
    </section>
  );
}
