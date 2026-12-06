import type { PublicationStatus } from "@/lib/types";

const DAILY_LEVEL_STATUSES = new Set<PublicationStatus>([
  "draft",
  "published",
  "archived",
]);
const MARKET_UPDATE_STATUSES = new Set(["draft", "published"]);
const MARKET_BIASES = new Set(["Bullish", "Bearish", "Sideways", "Neutral"]);
const OUTCOME_STATUSES = new Set(["pending", "successful", "unsuccessful"]);
const NUMERIC_MARKET_FIELDS = [
  "immediate_support",
  "strong_support",
  "immediate_resistance",
  "strong_resistance",
  "target_1",
  "target_2",
  "target_3",
  "stop_loss",
  "invalidation_level",
  "result_points",
  "realized_return_pct",
] as const;
const STRING_MARKET_FIELDS = [
  "entry_zone",
  "risk_reward",
  "actual_outcome",
  "important_observations",
  "market_conditions",
  "risk_management_notes",
  "additional_instructions",
  "reference_image_url",
] as const;
const RESERVED_MARKET_FIELDS = new Set([
  "market_bias",
  "outcome_status",
  ...NUMERIC_MARKET_FIELDS,
  ...STRING_MARKET_FIELDS,
  "additional_supports",
  "additional_resistances",
]);

export type AdminDocumentInput = Record<string, unknown>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function requiredString(
  value: unknown,
  field: string,
  maxLength: number
): string {
  if (typeof value !== "string" || !value.trim() || value.length > maxLength) {
    throw new Error(`${field} is required and must be at most ${maxLength} characters.`);
  }
  return value.trim();
}

function optionalString(
  value: unknown,
  field: string,
  maxLength: number
): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string" || value.length > maxLength) {
    throw new Error(`${field} must be a string of at most ${maxLength} characters.`);
  }
  const trimmed = value.trim();
  return trimmed || undefined;
}

function requiredDate(value: unknown, field: string): string {
  const date = requiredString(value, field, 10);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    new Date(`${date}T00:00:00.000Z`).toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`${field} must use the YYYY-MM-DD format.`);
  }
  return date;
}

function parseExtraLevels(value: unknown, field: string): Record<string, unknown>[] | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  if (!Array.isArray(value)) throw new Error(`${field} must be a JSON array.`);
  return value.map((entry, index) => {
    if (!isRecord(entry)) throw new Error(`${field}[${index}] must be an object.`);
    const label = optionalString(entry.label, `${field}[${index}].label`, 80);
    const note = optionalString(entry.note, `${field}[${index}].note`, 500);
    const number = Number(entry.value);
    if (entry.value === "" || entry.value === null || !Number.isFinite(number)) {
      throw new Error(`${field}[${index}].value must be a number.`);
    }
    return {
      ...(label ? { label } : {}),
      value: number,
      ...(note ? { note } : {}),
    };
  });
}

export function parseDailyLevelInput(value: unknown): AdminDocumentInput {
  if (!isRecord(value)) throw new Error("Daily level data must be an object.");

  const title = requiredString(value.title, "Title", 150);
  const date = requiredDate(value.date, "Date");
  if (typeof value.status !== "string" || !DAILY_LEVEL_STATUSES.has(value.status as PublicationStatus)) {
    throw new Error("Choose a valid publication status.");
  }
  const description = optionalString(value.description, "Description", 5000);
  const notes = optionalString(value.notes, "Notes", 5000);
  const rawMarketData = value.marketData === undefined || value.marketData === null
    ? {}
    : value.marketData;
  if (!isRecord(rawMarketData)) throw new Error("Market data must be an object.");

  const marketData: Record<string, unknown> = {};
  const bias = optionalString(rawMarketData.market_bias, "Market bias", 20);
  if (bias && !MARKET_BIASES.has(bias)) {
    throw new Error("Choose a valid market bias.");
  }
  if (bias) marketData.market_bias = bias;

  const outcome = optionalString(rawMarketData.outcome_status, "Outcome status", 20);
  if (outcome && !OUTCOME_STATUSES.has(outcome)) {
    throw new Error("Choose a valid mapping outcome.");
  }
  if (outcome) marketData.outcome_status = outcome;

  for (const field of NUMERIC_MARKET_FIELDS) {
    const raw = rawMarketData[field];
    if (raw === undefined || raw === null || raw === "") continue;
    const number = typeof raw === "number" ? raw : Number(raw);
    if (!Number.isFinite(number)) throw new Error(`${field} must be a number.`);
    marketData[field] = number;
  }

  for (const field of STRING_MARKET_FIELDS) {
    const parsed = optionalString(rawMarketData[field], field, 5000);
    if (parsed) marketData[field] = parsed;
  }

  for (const field of ["additional_supports", "additional_resistances"] as const) {
    const entries = parseExtraLevels(rawMarketData[field], field);
    if (entries) marketData[field] = entries;
  }

  if (value.customMarketData !== undefined && value.customMarketData !== "") {
    if (!isRecord(value.customMarketData)) {
      throw new Error("Custom market data must be an object.");
    }
    for (const [key, customValue] of Object.entries(value.customMarketData)) {
      if (!/^[A-Za-z][A-Za-z0-9_ -]{0,49}$/.test(key) || RESERVED_MARKET_FIELDS.has(key)) {
        throw new Error(`Custom market-data key "${key}" is invalid.`);
      }
      if (
        typeof customValue !== "string" &&
        typeof customValue !== "number" &&
        typeof customValue !== "boolean"
      ) {
        throw new Error(`Custom market-data value for "${key}" must be text, numeric, or true/false.`);
      }
      if (typeof customValue === "number" && !Number.isFinite(customValue)) {
        throw new Error(`Custom market-data value for "${key}" must be finite.`);
      }
      marketData[key] = customValue;
    }
  }

  return {
    title,
    date,
    status: value.status,
    ...(description ? { description } : {}),
    ...(notes ? { notes } : {}),
    marketData,
  };
}

export function parseMarketUpdateInput(value: unknown): AdminDocumentInput {
  if (!isRecord(value)) throw new Error("Market update data must be an object.");

  const title = requiredString(value.title, "Title", 200);
  const content = requiredString(value.content, "Content", 10000);
  const date = requiredDate(value.date, "Date");
  if (typeof value.status !== "string" || !MARKET_UPDATE_STATUSES.has(value.status)) {
    throw new Error("Choose a valid publication status.");
  }
  const category = optionalString(value.category, "Category", 80);

  return {
    title,
    content,
    date,
    status: value.status,
    ...(category ? { category } : {}),
  };
}
