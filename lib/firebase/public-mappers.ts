import type { DocumentData } from "firebase/firestore";
import type { DailyLevelRecord, MarketUpdateRecord } from "@/lib/types";

const DAILY_LEVEL_MARKET_FIELDS = new Set([
  "market_bias",
  "market_outlook",
  "market_commentary",
  "immediate_support",
  "strong_support",
  "additional_supports",
  "immediate_resistance",
  "strong_resistance",
  "additional_resistances",
  "entry_zone",
  "target_1",
  "target_2",
  "target_3",
  "stop_loss",
  "invalidation_level",
  "risk_reward",
  "outcome_status",
  "actual_outcome",
  "result_points",
  "realized_return_pct",
  "important_observations",
  "market_conditions",
  "risk_management_notes",
  "additional_instructions",
  "reference_image_url",
]);

function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function asNumber(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value !== "number" && typeof value !== "string") {
    throw new Error("Firestore market-data field has an invalid numeric value.");
  }
  if (typeof value === "string" && !value.trim()) return null;
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) {
    throw new Error("Firestore market-data field has an invalid numeric value.");
  }
  return parsed;
}

function asExtraLevels(value: unknown): DailyLevelRecord["additional_supports"] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    const item = asRecord(entry);
    const level = asNumber(item.value);
    if (level === null) return [];
    return [{
      label: asString(item.label),
      value: level,
      note: asNullableString(item.note) || undefined,
    }];
  });
}

function timestampToIso(value: unknown, field: string): string {
  let date: Date | null = null;
  if (value instanceof Date) date = value;
  else if (typeof value === "string") date = new Date(value);
  else if (value && typeof value === "object" && "toDate" in value) {
    const toDate = (value as { toDate?: unknown }).toDate;
    if (typeof toDate === "function") date = toDate.call(value) as Date;
  }
  if (!date || Number.isNaN(date.getTime())) {
    throw new Error(`Firestore document has an invalid ${field} timestamp.`);
  }
  return date.toISOString();
}

function optionalTimestampToIso(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  return timestampToIso(value, "optional");
}

function toCustomMarketData(marketData: Record<string, unknown>) {
  return Object.entries(marketData)
    .filter(([key, value]) => !DAILY_LEVEL_MARKET_FIELDS.has(key) && ["string", "number", "boolean"].includes(typeof value))
    .map(([key, value]) => ({ key, value: String(value) }));
}

export function dailyLevelToApi(
  id: string,
  value: DocumentData
): DailyLevelRecord {
  const marketData = asRecord(value.marketData);
  const date = asString(value.date);
  const title = asString(value.title);
  if (
    value.status !== "draft" &&
    value.status !== "published" &&
    value.status !== "archived"
  ) {
    throw new Error("Firestore daily-level document has an invalid publication status.");
  }
  const status = value.status;
  let marketBias: DailyLevelRecord["market_bias"] = "Neutral";
  if (marketData.market_bias !== undefined && marketData.market_bias !== null) {
    if (
      marketData.market_bias !== "Bullish" &&
      marketData.market_bias !== "Bearish" &&
      marketData.market_bias !== "Sideways" &&
      marketData.market_bias !== "Neutral"
    ) {
      throw new Error("Firestore daily-level document has an invalid market bias.");
    }
    marketBias = marketData.market_bias;
  }
  const outcomeStatus = marketData.outcome_status;
  if (
    outcomeStatus !== null &&
    outcomeStatus !== undefined &&
    outcomeStatus !== "pending" &&
    outcomeStatus !== "successful" &&
    outcomeStatus !== "unsuccessful"
  ) {
    throw new Error("Firestore daily-level document has an invalid recorded outcome status.");
  }

  return {
    id,
    title,
    date,
    description: asString(value.description),
    notes: asString(value.notes),
    marketData,
    publication_date: date,
    instrument: title,
    status,
    version: asNumber(value.version) || 1,
    market_bias: marketBias,
    market_outlook: asNullableString(value.description),
    market_commentary: asNullableString(value.notes),
    immediate_support: asNumber(marketData.immediate_support),
    strong_support: asNumber(marketData.strong_support),
    additional_supports: asExtraLevels(marketData.additional_supports),
    immediate_resistance: asNumber(marketData.immediate_resistance),
    strong_resistance: asNumber(marketData.strong_resistance),
    additional_resistances: asExtraLevels(marketData.additional_resistances),
    entry_zone: asNullableString(marketData.entry_zone),
    target_1: asNumber(marketData.target_1),
    target_2: asNumber(marketData.target_2),
    target_3: asNumber(marketData.target_3),
    stop_loss: asNumber(marketData.stop_loss),
    invalidation_level: asNumber(marketData.invalidation_level),
    risk_reward: asNullableString(marketData.risk_reward),
    outcome_status: outcomeStatus || "pending",
    actual_outcome: asNullableString(marketData.actual_outcome),
    result_points: asNumber(marketData.result_points),
    realized_return_pct: asNumber(marketData.realized_return_pct),
    important_observations: asNullableString(marketData.important_observations),
    market_conditions: asNullableString(marketData.market_conditions),
    risk_management_notes: asNullableString(marketData.risk_management_notes),
    additional_instructions: asNullableString(marketData.additional_instructions),
    reference_image_url: asNullableString(marketData.reference_image_url),
    custom_market_data: toCustomMarketData(marketData),
    updated_at: optionalTimestampToIso(value.updatedAt),
  };
}

export function marketUpdateToApi(
  id: string,
  value: DocumentData
): MarketUpdateRecord {
  if (value.status !== "published" && value.status !== "draft") {
    throw new Error("Firestore market-update document has an invalid publication status.");
  }
  return {
    id,
    title: asString(value.title),
    content: asString(value.content),
    category: asString(value.category, "Market update"),
    date: timestampToIso(value.date, "date"),
    status: value.status,
  };
}
