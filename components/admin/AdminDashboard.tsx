"use client";

import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import type {
  ContactEnquiryRecord,
  DailyLevelRecord,
  MarketUpdateRecord,
} from "@/lib/types";

type AdminTab = "daily-levels" | "market-updates" | "enquiries";

interface DailyLevelDraft {
  title: string;
  date: string;
  status: "draft" | "published" | "archived";
  description: string;
  notes: string;
  market_bias: string;
  immediate_support: string;
  strong_support: string;
  additional_supports: ExtraLevelDraft[];
  immediate_resistance: string;
  strong_resistance: string;
  additional_resistances: ExtraLevelDraft[];
  entry_zone: string;
  target_1: string;
  target_2: string;
  target_3: string;
  stop_loss: string;
  invalidation_level: string;
  risk_reward: string;
  outcome_status: string;
  actual_outcome: string;
  result_points: string;
  realized_return_pct: string;
  important_observations: string;
  market_conditions: string;
  risk_management_notes: string;
  additional_instructions: string;
  reference_image_url: string;
  custom_market_data: CustomFieldDraft[];
}

type DailyTextField = {
  [Key in keyof DailyLevelDraft]: DailyLevelDraft[Key] extends string ? Key : never;
}[keyof DailyLevelDraft];

interface ExtraLevelDraft {
  label: string;
  value: string;
  note: string;
}

interface CustomFieldDraft {
  key: string;
  value: string;
}

interface MarketUpdateDraft {
  title: string;
  content: string;
  category: string;
  date: string;
  status: "draft" | "published";
}

const EMPTY_DAILY_DRAFT: DailyLevelDraft = {
  title: "",
  date: "",
  status: "draft",
  description: "",
  notes: "",
  market_bias: "",
  immediate_support: "",
  strong_support: "",
  additional_supports: [],
  immediate_resistance: "",
  strong_resistance: "",
  additional_resistances: [],
  entry_zone: "",
  target_1: "",
  target_2: "",
  target_3: "",
  stop_loss: "",
  invalidation_level: "",
  risk_reward: "",
  outcome_status: "",
  actual_outcome: "",
  result_points: "",
  realized_return_pct: "",
  important_observations: "",
  market_conditions: "",
  risk_management_notes: "",
  additional_instructions: "",
  reference_image_url: "",
  custom_market_data: [],
};

const EMPTY_UPDATE_DRAFT: MarketUpdateDraft = {
  title: "",
  content: "",
  category: "",
  date: "",
  status: "draft",
};

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#171717] px-3 py-2 text-sm text-white outline-none focus:border-gold-500/60";
const labelClass = "block space-y-1.5 text-xs text-neutral-300";

function Field({
  label,
  children,
  required = false,
}: {
  label: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label className={labelClass}>
      <span>
        {label}
        {required && <span className="ml-1 text-gold-400">*</span>}
      </span>
      {children}
    </label>
  );
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  let result: unknown;
  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }
  if (!response.ok) {
    const message =
      result && typeof result === "object" && "error" in result &&
      typeof result.error === "string"
        ? result.error
        : "The request could not be completed.";
    throw new Error(message);
  }
  return result as T;
}

function valueAsText(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

function extraLevelsFromValue(value: unknown): ExtraLevelDraft[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) return [];
    const level = entry as Record<string, unknown>;
    return [{
      label: valueAsText(level.label),
      value: valueAsText(level.value),
      note: valueAsText(level.note),
    }];
  });
}

function dailyDraftFromRecord(record: DailyLevelRecord): DailyLevelDraft {
  const data = record.marketData;
  return {
    title: record.title,
    date: record.date.slice(0, 10),
    status: record.status,
    description: record.description,
    notes: record.notes,
    market_bias: valueAsText(data.market_bias),
    immediate_support: valueAsText(data.immediate_support),
    strong_support: valueAsText(data.strong_support),
    additional_supports: extraLevelsFromValue(data.additional_supports),
    immediate_resistance: valueAsText(data.immediate_resistance),
    strong_resistance: valueAsText(data.strong_resistance),
    additional_resistances: extraLevelsFromValue(data.additional_resistances),
    entry_zone: valueAsText(data.entry_zone),
    target_1: valueAsText(data.target_1),
    target_2: valueAsText(data.target_2),
    target_3: valueAsText(data.target_3),
    stop_loss: valueAsText(data.stop_loss),
    invalidation_level: valueAsText(data.invalidation_level),
    risk_reward: valueAsText(data.risk_reward),
    outcome_status: valueAsText(data.outcome_status),
    actual_outcome: valueAsText(data.actual_outcome),
    result_points: valueAsText(data.result_points),
    realized_return_pct: valueAsText(data.realized_return_pct),
    important_observations: valueAsText(data.important_observations),
    market_conditions: valueAsText(data.market_conditions),
    risk_management_notes: valueAsText(data.risk_management_notes),
    additional_instructions: valueAsText(data.additional_instructions),
    reference_image_url: valueAsText(data.reference_image_url),
    custom_market_data: record.custom_market_data.map(({ key, value }) => ({
      key,
      value,
    })),
  };
}

function dailyDraftPayload(draft: DailyLevelDraft) {
  return {
    title: draft.title,
    date: draft.date,
    status: draft.status,
    description: draft.description,
    notes: draft.notes,
    customMarketData: Object.fromEntries(
      draft.custom_market_data
        .filter((entry) => entry.key.trim())
        .map((entry) => [entry.key.trim(), entry.value])
    ),
    marketData: {
      market_bias: draft.market_bias,
      immediate_support: draft.immediate_support,
      strong_support: draft.strong_support,
      additional_supports: draft.additional_supports
        .filter((entry) => entry.value.trim())
        .map((entry) => ({
          label: entry.label,
          value: entry.value,
          note: entry.note,
        })),
      immediate_resistance: draft.immediate_resistance,
      strong_resistance: draft.strong_resistance,
      additional_resistances: draft.additional_resistances
        .filter((entry) => entry.value.trim())
        .map((entry) => ({
          label: entry.label,
          value: entry.value,
          note: entry.note,
        })),
      entry_zone: draft.entry_zone,
      target_1: draft.target_1,
      target_2: draft.target_2,
      target_3: draft.target_3,
      stop_loss: draft.stop_loss,
      invalidation_level: draft.invalidation_level,
      risk_reward: draft.risk_reward,
      outcome_status: draft.outcome_status,
      actual_outcome: draft.actual_outcome,
      result_points: draft.result_points,
      realized_return_pct: draft.realized_return_pct,
      important_observations: draft.important_observations,
      market_conditions: draft.market_conditions,
      risk_management_notes: draft.risk_management_notes,
      additional_instructions: draft.additional_instructions,
      reference_image_url: draft.reference_image_url,
    },
  };
}

function updateDraftFromRecord(record: MarketUpdateRecord): MarketUpdateDraft {
  return {
    title: record.title,
    content: record.content,
    category: record.category === "Market update" ? "" : record.category,
    date: record.date.slice(0, 10),
    status: record.status,
  };
}

export default function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("daily-levels");
  const [dailyLevels, setDailyLevels] = useState<DailyLevelRecord[]>([]);
  const [marketUpdates, setMarketUpdates] = useState<MarketUpdateRecord[]>([]);
  const [enquiries, setEnquiries] = useState<ContactEnquiryRecord[]>([]);
  const [dailyDraft, setDailyDraft] = useState(EMPTY_DAILY_DRAFT);
  const [updateDraft, setUpdateDraft] = useState(EMPTY_UPDATE_DRAFT);
  const [editingDailyId, setEditingDailyId] = useState<string | null>(null);
  const [editingUpdateId, setEditingUpdateId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const refreshRecords = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [dailyResult, updateResult, enquiryResult] = await Promise.all([
        requestJson<{ records: DailyLevelRecord[] }>("/api/admin/daily-levels"),
        requestJson<{ records: MarketUpdateRecord[] }>("/api/admin/market-updates"),
        requestJson<{ records: ContactEnquiryRecord[] }>("/api/admin/enquiries"),
      ]);
      setDailyLevels(dailyResult.records);
      setMarketUpdates(updateResult.records);
      setEnquiries(enquiryResult.records);
    } catch (loadError) {
      setError(
        loadError instanceof Error ? loadError.message : "Unable to load Firestore records."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshRecords();
  }, [refreshRecords]);

  function resetDailyForm() {
    setDailyDraft(EMPTY_DAILY_DRAFT);
    setEditingDailyId(null);
    setError(null);
    setMessage(null);
  }

  function resetUpdateForm() {
    setUpdateDraft(EMPTY_UPDATE_DRAFT);
    setEditingUpdateId(null);
    setError(null);
    setMessage(null);
  }

  async function saveDailyLevel(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const body = dailyDraftPayload(dailyDraft);
      await requestJson(
        editingDailyId
          ? `/api/admin/daily-levels/${encodeURIComponent(editingDailyId)}`
          : "/api/admin/daily-levels",
        {
          method: editingDailyId ? "PATCH" : "POST",
          body: JSON.stringify(body),
        }
      );
      toast.success(
        editingDailyId
          ? "Daily level updated successfully."
          : "Daily level saved successfully."
      );
      resetDailyForm();
      await refreshRecords();
    } catch (saveError) {
      const errorMessage =
        saveError instanceof Error ? saveError.message : "Unable to save daily level.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  }

  async function saveMarketUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await requestJson(
        editingUpdateId
          ? `/api/admin/market-updates/${encodeURIComponent(editingUpdateId)}`
          : "/api/admin/market-updates",
        {
          method: editingUpdateId ? "PATCH" : "POST",
          body: JSON.stringify(updateDraft),
        }
      );
      setMessage(editingUpdateId ? "Market update updated." : "Market update created.");
      resetUpdateForm();
      await refreshRecords();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save market update.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(kind: AdminTab, id: string, title: string) {
    if (!window.confirm(`Permanently delete "${title}"?`)) return;
    setError(null);
    setMessage(null);
    try {
      await requestJson(`/api/admin/${kind}/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (kind === "daily-levels" && editingDailyId === id) resetDailyForm();
      if (kind === "market-updates" && editingUpdateId === id) resetUpdateForm();
      setMessage("Record deleted.");
      await refreshRecords();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete record.");
    }
  }

  async function signOut() {
    try {
      await requestJson("/api/admin/session", { method: "DELETE" });
      router.refresh();
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : "Unable to sign out.");
    }
  }

  const dailyInput = (field: DailyTextField, label: string, type = "text") => (
    <Field key={field} label={label}>
      <input
        type={type}
        step={type === "number" ? "any" : undefined}
        value={dailyDraft[field]}
        onChange={(event) =>
          setDailyDraft((draft) => ({ ...draft, [field]: event.target.value }))
        }
        className={inputClass}
      />
    </Field>
  );

  const dailyTextArea = (
    field: DailyTextField,
    label: string,
    rows = 3
  ) => (
    <Field key={field} label={label}>
      <textarea
        rows={rows}
        value={dailyDraft[field]}
        onChange={(event) =>
          setDailyDraft((draft) => ({ ...draft, [field]: event.target.value }))
        }
        className={`${inputClass} resize-y`}
      />
    </Field>
  );

  const renderExtraLevels = (
    field: "additional_supports" | "additional_resistances",
    label: string
  ) => (
    <fieldset className="space-y-3 rounded-lg border border-white/5 p-3">
      <legend className="px-1 text-xs text-neutral-300">{label} (optional)</legend>
      {dailyDraft[field].map((entry, index) => (
        <div key={`${field}-${index}`} className="grid gap-2 sm:grid-cols-[1fr_1fr_1.5fr_auto]">
          <input
            aria-label={`${label} ${index + 1} label`}
            value={entry.label}
            onChange={(event) =>
              setDailyDraft((draft) => {
                const entries = [...draft[field]];
                entries[index] = { ...entries[index], label: event.target.value };
                return { ...draft, [field]: entries };
              })
            }
            className={inputClass}
            placeholder="Label (e.g. S1)"
          />
          <input
            aria-label={`${label} ${index + 1} value`}
            type="number"
            step="any"
            required
            value={entry.value}
            onChange={(event) =>
              setDailyDraft((draft) => {
                const entries = [...draft[field]];
                entries[index] = { ...entries[index], value: event.target.value };
                return { ...draft, [field]: entries };
              })
            }
            className={inputClass}
            placeholder="Price"
          />
          <input
            aria-label={`${label} ${index + 1} note`}
            value={entry.note}
            onChange={(event) =>
              setDailyDraft((draft) => {
                const entries = [...draft[field]];
                entries[index] = { ...entries[index], note: event.target.value };
                return { ...draft, [field]: entries };
              })
            }
            className={inputClass}
            placeholder="Note (optional)"
          />
          <button
            type="button"
            onClick={() =>
              setDailyDraft((draft) => ({
                ...draft,
                [field]: draft[field].filter((_, itemIndex) => itemIndex !== index),
              }))
            }
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-400 hover:text-white"
            aria-label={`Remove ${label.toLowerCase()} ${index + 1}`}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          setDailyDraft((draft) => ({
            ...draft,
            [field]: [...draft[field], { label: "", value: "", note: "" }],
          }))
        }
        className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gold-300 hover:bg-white/5"
      >
        Add {label.toLowerCase()}
      </button>
    </fieldset>
  );

  const renderCustomFields = () => (
    <fieldset className="space-y-3 rounded-lg border border-white/5 p-3">
      <legend className="px-1 text-xs text-neutral-300">Custom fields (optional)</legend>
      {dailyDraft.custom_market_data.map((field, index) => (
        <div key={`custom-${index}`} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
          <input
            aria-label={`Custom field ${index + 1} name`}
            required
            value={field.key}
            onChange={(event) =>
              setDailyDraft((draft) => {
                const fields = [...draft.custom_market_data];
                fields[index] = { ...fields[index], key: event.target.value };
                return { ...draft, custom_market_data: fields };
              })
            }
            className={inputClass}
            placeholder="Field name"
          />
          <input
            aria-label={`Custom field ${index + 1} value`}
            required
            value={field.value}
            onChange={(event) =>
              setDailyDraft((draft) => {
                const fields = [...draft.custom_market_data];
                fields[index] = { ...fields[index], value: event.target.value };
                return { ...draft, custom_market_data: fields };
              })
            }
            className={inputClass}
            placeholder="Value"
          />
          <button
            type="button"
            onClick={() =>
              setDailyDraft((draft) => ({
                ...draft,
                custom_market_data: draft.custom_market_data.filter(
                  (_, itemIndex) => itemIndex !== index
                ),
              }))
            }
            className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-400 hover:text-white"
            aria-label={`Remove custom field ${index + 1}`}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          setDailyDraft((draft) => ({
            ...draft,
            custom_market_data: [...draft.custom_market_data, { key: "", value: "" }],
          }))
        }
        className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gold-300 hover:bg-white/5"
      >
        Add custom field
      </button>
    </fieldset>
  );

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-gold-400">
              Firestore management
            </p>
            <h1 className="mt-1 text-2xl font-display font-extrabold text-white sm:text-3xl">
              Admin dashboard
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-xs text-neutral-400 hover:text-white">
              View site
            </Link>
            <button
              type="button"
              onClick={() => void signOut()}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-200 hover:bg-white/5"
            >
              Sign out
            </button>
          </div>
        </header>

        <nav className="mb-6 flex flex-wrap gap-2" aria-label="Admin collections">
          {([
            ["daily-levels", `Daily levels (${dailyLevels.length})`],
            ["market-updates", `Market updates (${marketUpdates.length})`],
            ["enquiries", `Enquiries (${enquiries.length})`],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setTab(value);
                setError(null);
                setMessage(null);
              }}
              className={`rounded-lg px-4 py-2 text-xs font-mono ${
                tab === value
                  ? "bg-gold-500 text-black"
                  : "border border-white/10 text-neutral-300 hover:bg-white/5"
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => void refreshRecords()}
            disabled={loading}
            className="ml-auto rounded-lg border border-white/10 px-3 py-2 text-xs text-neutral-300 hover:bg-white/5 disabled:opacity-50"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </nav>

        {error && (
          <p role="alert" className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
            {message}
          </p>
        )}

        {tab === "daily-levels" ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-white">
                  {editingDailyId ? "Edit daily level" : "Add daily level"}
                </h2>
                {editingDailyId && (
                  <button type="button" onClick={resetDailyForm} className="text-xs text-neutral-400 hover:text-white">
                    Cancel edit
                  </button>
                )}
              </div>
              <form onSubmit={saveDailyLevel} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Instrument / title" required>
                    <input
                      required
                      maxLength={150}
                      value={dailyDraft.title}
                      onChange={(event) => setDailyDraft((draft) => ({ ...draft, title: event.target.value }))}
                      className={inputClass}
                      placeholder="NIFTY 50"
                    />
                  </Field>
                  <Field label="Date" required>
                    <input
                      required
                      type="date"
                      value={dailyDraft.date}
                      onChange={(event) => setDailyDraft((draft) => ({ ...draft, date: event.target.value }))}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Publication status" required>
                    <select
                      value={dailyDraft.status}
                      onChange={(event) =>
                        setDailyDraft((draft) => ({
                          ...draft,
                          status: event.target.value as DailyLevelDraft["status"],
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="draft">Draft (hidden)</option>
                      <option value="published">Published</option>
                      <option value="archived">Archived (hidden)</option>
                    </select>
                  </Field>
                  <Field label="Market bias (optional)">
                    <select
                      value={dailyDraft.market_bias}
                      onChange={(event) => setDailyDraft((draft) => ({ ...draft, market_bias: event.target.value }))}
                      className={inputClass}
                    >
                      <option value="">Neutral (default)</option>
                      <option value="Bullish">Bullish</option>
                      <option value="Bearish">Bearish</option>
                      <option value="Sideways">Sideways</option>
                      <option value="Neutral">Neutral</option>
                    </select>
                  </Field>
                </div>

                <details open className="rounded-xl border border-white/10 p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-gold-300">
                    Market levels and trade plan (all optional)
                  </summary>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {dailyInput("immediate_support", "Immediate support", "number")}
                    {dailyInput("strong_support", "Strong support", "number")}
                    {dailyInput("immediate_resistance", "Immediate resistance", "number")}
                    {dailyInput("strong_resistance", "Strong resistance", "number")}
                    {dailyInput("entry_zone", "Entry zone")}
                    {dailyInput("risk_reward", "Risk / reward")}
                    {dailyInput("target_1", "Target 1", "number")}
                    {dailyInput("target_2", "Target 2", "number")}
                    {dailyInput("target_3", "Target 3", "number")}
                    {dailyInput("stop_loss", "Stop loss", "number")}
                    {dailyInput("invalidation_level", "Invalidation level", "number")}
                  </div>
                </details>

                <details className="rounded-xl border border-white/10 p-4">
                  <summary className="cursor-pointer text-sm font-semibold text-gold-300">
                    Commentary, audit outcome, and advanced fields
                  </summary>
                  <div className="mt-4 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      {dailyInput("outcome_status", "Outcome status")}
                      {dailyInput("actual_outcome", "Actual outcome")}
                      {dailyInput("result_points", "Result points", "number")}
                      {dailyInput("realized_return_pct", "Realized return (%)", "number")}
                      {dailyInput("reference_image_url", "Reference image URL")}
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {dailyTextArea("description", "Market outlook / description")}
                      {dailyTextArea("notes", "Market commentary / notes")}
                      {dailyTextArea("important_observations", "Important observations")}
                      {dailyTextArea("market_conditions", "Market conditions")}
                      {dailyTextArea("risk_management_notes", "Risk management notes")}
                      {dailyTextArea("additional_instructions", "Additional instructions")}
                    </div>
                    <div className="space-y-3">
                      {renderExtraLevels("additional_supports", "Support level")}
                      {renderExtraLevels("additional_resistances", "Resistance level")}
                      {renderCustomFields()}
                    </div>
                  </div>
                </details>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-gold-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black disabled:opacity-50"
                  >
                    {saving ? "Saving..." : editingDailyId ? "Save changes" : "Create daily level"}
                  </button>
                  {!editingDailyId && (
                    <button type="button" onClick={resetDailyForm} className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-neutral-300">
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#101010] p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold text-white">Daily-level documents</h2>
              {loading && dailyLevels.length === 0 ? (
                <p className="text-xs text-neutral-400">Loading documents...</p>
              ) : dailyLevels.length === 0 ? (
                <p className="text-xs text-neutral-400">No daily-level documents yet.</p>
              ) : (
                <div className="space-y-2">
                  {dailyLevels.map((record) => (
                    <article key={record.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white">{record.title || "(Untitled)"}</h3>
                        <p className="mt-1 text-[10px] font-mono text-neutral-500">
                          {record.date} · {record.status}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDailyDraft(dailyDraftFromRecord(record));
                            setEditingDailyId(record.id);
                            setError(null);
                            setMessage(null);
                          }}
                          className="rounded-md border border-white/10 px-2.5 py-1.5 text-[10px] text-neutral-200 hover:bg-white/5"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteRecord("daily-levels", record.id, record.title)}
                          className="rounded-md border border-red-500/20 px-2.5 py-1.5 text-[10px] text-red-300 hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : tab === "market-updates" ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
            <section className="rounded-2xl border border-white/10 bg-[#101010] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-white">
                  {editingUpdateId ? "Edit market update" : "Add market update"}
                </h2>
                {editingUpdateId && (
                  <button type="button" onClick={resetUpdateForm} className="text-xs text-neutral-400 hover:text-white">
                    Cancel edit
                  </button>
                )}
              </div>
              <form onSubmit={saveMarketUpdate} className="space-y-4">
                <Field label="Title" required>
                  <input
                    required
                    maxLength={200}
                    value={updateDraft.title}
                    onChange={(event) => setUpdateDraft((draft) => ({ ...draft, title: event.target.value }))}
                    className={inputClass}
                  />
                </Field>
                <Field label="Content" required>
                  <textarea
                    required
                    rows={8}
                    maxLength={10000}
                    value={updateDraft.content}
                    onChange={(event) => setUpdateDraft((draft) => ({ ...draft, content: event.target.value }))}
                    className={`${inputClass} resize-y`}
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Date" required>
                    <input
                      required
                      type="date"
                      value={updateDraft.date}
                      onChange={(event) => setUpdateDraft((draft) => ({ ...draft, date: event.target.value }))}
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Category (optional)">
                    <input
                      maxLength={80}
                      value={updateDraft.category}
                      onChange={(event) => setUpdateDraft((draft) => ({ ...draft, category: event.target.value }))}
                      className={inputClass}
                      placeholder="Market update"
                    />
                  </Field>
                  <Field label="Publication status" required>
                    <select
                      value={updateDraft.status}
                      onChange={(event) =>
                        setUpdateDraft((draft) => ({
                          ...draft,
                          status: event.target.value as MarketUpdateDraft["status"],
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="draft">Draft (hidden)</option>
                      <option value="published">Published</option>
                    </select>
                  </Field>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-gold-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black disabled:opacity-50"
                  >
                    {saving ? "Saving..." : editingUpdateId ? "Save changes" : "Create market update"}
                  </button>
                  {!editingUpdateId && (
                    <button type="button" onClick={resetUpdateForm} className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-neutral-300">
                      Clear
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#101010] p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold text-white">Market-update documents</h2>
              {loading && marketUpdates.length === 0 ? (
                <p className="text-xs text-neutral-400">Loading documents...</p>
              ) : marketUpdates.length === 0 ? (
                <p className="text-xs text-neutral-400">No market-update documents yet.</p>
              ) : (
                <div className="space-y-2">
                  {marketUpdates.map((record) => (
                    <article key={record.id} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white">{record.title || "(Untitled)"}</h3>
                        <p className="mt-1 text-[10px] font-mono text-neutral-500">
                          {record.date.slice(0, 10)} · {record.status}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUpdateDraft(updateDraftFromRecord(record));
                            setEditingUpdateId(record.id);
                            setError(null);
                            setMessage(null);
                          }}
                          className="rounded-md border border-white/10 px-2.5 py-1.5 text-[10px] text-neutral-200 hover:bg-white/5"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void deleteRecord("market-updates", record.id, record.title)}
                          className="rounded-md border border-red-500/20 px-2.5 py-1.5 text-[10px] text-red-300 hover:bg-red-500/10"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : (
          <section className="rounded-2xl border border-white/10 bg-[#101010] p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-white">Contact enquiries</h2>
              <p className="mt-1 text-xs text-neutral-400">
                Private records from the contact_enquiries collection. Deletion is permanent.
              </p>
            </div>
            {loading && enquiries.length === 0 ? (
              <p className="text-xs text-neutral-400">Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
              <p className="text-xs text-neutral-400">No contact enquiries found.</p>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enquiry) => (
                  <article
                    key={enquiry.id}
                    className="rounded-xl border border-white/10 bg-black/20 p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="break-words text-sm font-semibold text-white">
                          {enquiry.subject || "No subject"}
                        </h3>
                        <p className="mt-1 break-all text-xs text-gold-300">
                          {enquiry.name || "Unknown sender"} · {enquiry.email || "No email"}
                        </p>
                        <p className="mt-1 text-[10px] font-mono text-neutral-500">
                          {enquiry.phone ? `${enquiry.phone} · ` : ""}
                          {enquiry.createdAt
                            ? new Date(enquiry.createdAt).toLocaleString("en-IN", {
                                dateStyle: "medium",
                                timeStyle: "short",
                                timeZone: "Asia/Kolkata",
                              })
                            : "Date not recorded"}{" "}
                          · {enquiry.status}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          void deleteRecord(
                            "enquiries",
                            enquiry.id,
                            enquiry.subject || enquiry.name || enquiry.email
                          )
                        }
                        className="shrink-0 rounded-md border border-red-500/20 px-2.5 py-1.5 text-[10px] text-red-300 hover:bg-red-500/10"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-relaxed text-neutral-300">
                      {enquiry.message || "No message"}
                    </p>
                    {enquiry.adminNotes && (
                      <p className="mt-3 border-t border-white/5 pt-3 text-xs text-neutral-500">
                        Admin notes: {enquiry.adminNotes}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3500}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </main>
  );
}
