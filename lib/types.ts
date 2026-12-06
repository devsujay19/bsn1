export type PublicationStatus = "draft" | "published" | "archived";
export type MarketBias = "Bullish" | "Bearish" | "Sideways" | "Neutral";
export type MappingOutcomeStatus = "pending" | "successful" | "unsuccessful";

export const INSTRUMENT_OPTIONS = [
  "NIFTY 50",
  "BANK NIFTY",
  "FINNIFTY",
  "MIDCPNIFTY",
  "SENSEX",
  "INDIA VIX",
] as const;

export interface ExtraLevelEntry {
  label: string;
  value: number;
  note?: string;
}

export interface DailyLevelRecord {
  id: string;
  title: string;
  date: string;
  description: string;
  notes: string;
  marketData: Record<string, unknown>;
  publication_date: string; // YYYY-MM-DD
  instrument: string;
  status: PublicationStatus;
  version: number;
  market_bias: MarketBias;
  market_outlook: string | null;
  market_commentary: string | null;
  immediate_support: number | null;
  strong_support: number | null;
  additional_supports: ExtraLevelEntry[];
  immediate_resistance: number | null;
  strong_resistance: number | null;
  additional_resistances: ExtraLevelEntry[];
  entry_zone: string | null;
  target_1: number | null;
  target_2: number | null;
  target_3: number | null;
  stop_loss: number | null;
  invalidation_level: number | null;
  risk_reward: string | null;
  important_observations: string | null;
  market_conditions: string | null;
  risk_management_notes: string | null;
  additional_instructions: string | null;
  reference_image_url: string | null;
  custom_market_data: { key: string; value: string }[];
  outcome_status: MappingOutcomeStatus;
  actual_outcome: string | null;
  result_points: number | null;
  realized_return_pct: number | null;
  updated_at: string | null;
}

export interface MarketUpdateRecord {
  id: string;
  title: string;
  content: string;
  category: string;
  date: string;
  status: "draft" | "published";
}

export interface ContactEnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  adminNotes: string | null;
  createdAt: string | null;
}
