import { createRequire } from "node:module";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const PAGE_SIZE = 1000;
const COLLECTIONS = {
  dailyLevels: "daily_levels",
  enquiries: "contact_enquiries",
};

function requiredEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function timestamp(value, label) {
  if (typeof value !== "string" || Number.isNaN(Date.parse(value))) {
    throw new Error(`Cannot import a record with an invalid ${label} timestamp.`);
  }
  return value;
}

function publicationStatus(value) {
  if (value === "draft" || value === "published" || value === "archived") return value;
  throw new Error(`Cannot import a daily level with unknown publication status: ${String(value)}`);
}

function enquiryStatus(value) {
  const statuses = {
    New: "new",
    "In Progress": "in_progress",
    Replied: "replied",
    Closed: "closed",
    new: "new",
    in_progress: "in_progress",
    replied: "replied",
    closed: "closed",
  };
  const status = statuses[value];
  if (!status) throw new Error(`Cannot import an enquiry with unknown status: ${String(value)}`);
  return status;
}

async function fetchSupabaseTable(baseUrl, serviceKey, table) {
  const rows = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const url = new URL(`/rest/v1/${table}`, baseUrl);
    url.search = new URLSearchParams({
      select: "*",
      order: "id.asc",
      limit: String(PAGE_SIZE),
      offset: String(offset),
    }).toString();
    const response = await fetch(url, {
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
    });
    if (!response.ok) {
      throw new Error(`Supabase export failed for ${table} (HTTP ${response.status}).`);
    }
    const page = await response.json();
    if (!Array.isArray(page)) throw new Error(`Supabase returned an invalid ${table} export.`);
    rows.push(...page);
    if (page.length < PAGE_SIZE) return rows;
  }
}

async function exportRecords() {
  const configuredUrl = requiredEnv("SUPABASE_URL");
  const supabaseUrl = new URL(configuredUrl);
  if (supabaseUrl.protocol !== "https:" || !supabaseUrl.hostname.endsWith(".supabase.co")) {
    throw new Error("SUPABASE_URL must be an HTTPS Supabase project URL.");
  }
  const serviceKey = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
  const [dailyLevels, enquiries] = await Promise.all([
    fetchSupabaseTable(supabaseUrl, serviceKey, "daily_levels"),
    fetchSupabaseTable(supabaseUrl, serviceKey, "contact_submissions"),
  ]);
  const backupPath = path.resolve(
    process.cwd(),
    "private-backups",
    `supabase-export-${new Date().toISOString().replace(/[:.]/g, "-")}.json`
  );
  await mkdir(path.dirname(backupPath), { recursive: true });
  await writeFile(
    backupPath,
    `${JSON.stringify(
      { formatVersion: 1, exportedAt: new Date().toISOString(), dailyLevels, enquiries },
      null,
      2
    )}\n`,
    { flag: "wx", mode: 0o600 }
  );
  console.log(`Exported ${dailyLevels.length} daily levels and ${enquiries.length} enquiries.`);
  console.log(`Private backup written to ${path.relative(process.cwd(), backupPath)}.`);
  console.log("The source Supabase records were not modified.");
}

async function initializeFirestore() {
  const projectId = requiredEnv("FIREBASE_ADMIN_PROJECT_ID");
  const clientEmail = requiredEnv("FIREBASE_ADMIN_CLIENT_EMAIL");
  const privateKey = requiredEnv("FIREBASE_ADMIN_PRIVATE_KEY").replace(/\\n/g, "\n");
  const require = createRequire(import.meta.url);
  const { cert, getApps, initializeApp } = require("firebase-admin/app");
  const { getFirestore, Timestamp } = require("firebase-admin/firestore");
  const app =
    getApps().find((entry) => entry.name === "supabase-data-import") ||
    initializeApp(
      { credential: cert({ projectId, clientEmail, privateKey }), projectId },
      "supabase-data-import"
    );
  return { db: getFirestore(app), Timestamp };
}

function dailyLevelDocument(row, Timestamp) {
  if (!row.id) throw new Error("Cannot import a daily level without its source ID.");
  const date = String(row.publication_date || "").slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Daily level ${row.id} has an invalid publication date.`);
  }
  const excluded = new Set([
    "id",
    "publication_date",
    "instrument",
    "status",
    "version",
    "market_outlook",
    "created_at",
    "updated_at",
    "published_at",
    "created_by",
    "updated_by",
    "outcome_updated_at",
    "outcome_updated_by",
  ]);
  const marketData = Object.fromEntries(
    Object.entries(row).filter(([key]) => !excluded.has(key))
  );
  return {
    id: String(row.id),
    data: {
      title: String(row.instrument || ""),
      date,
      description: row.market_outlook || "",
      marketData,
      notes: row.market_commentary || "",
      status: publicationStatus(row.status),
      version: Number(row.version) || 1,
      createdAt: Timestamp.fromDate(new Date(timestamp(row.created_at, "created_at"))),
      updatedAt: Timestamp.fromDate(new Date(timestamp(row.updated_at, "updated_at"))),
      publishedAt: row.published_at
        ? Timestamp.fromDate(new Date(timestamp(row.published_at, "published_at")))
        : null,
      createdBy: row.created_by || null,
      updatedBy: row.updated_by || null,
      outcomeUpdatedAt: row.outcome_updated_at
        ? Timestamp.fromDate(new Date(timestamp(row.outcome_updated_at, "outcome_updated_at")))
        : null,
      outcomeUpdatedBy: row.outcome_updated_by || null,
    },
  };
}

function enquiryDocument(row, Timestamp) {
  if (!row.id) throw new Error("Cannot import an enquiry without its source ID.");
  const createdAt = Timestamp.fromDate(new Date(timestamp(row.created_at, "created_at")));
  return {
    id: String(row.id),
    data: {
      name: String(row.full_name || row.name || ""),
      email: String(row.email || "").toLowerCase(),
      phone: row.phone || null,
      subject: row.subject || null,
      message: String(row.message || ""),
      status: enquiryStatus(row.status || "New"),
      adminNotes: row.admin_notes || row.adminNotes || null,
      createdAt,
      updatedAt: row.updated_at
        ? Timestamp.fromDate(new Date(timestamp(row.updated_at, "updated_at")))
        : createdAt,
    },
  };
}

async function importCollection(db, Timestamp, collectionName, rows, convert) {
  let imported = 0;
  let skipped = 0;
  for (const row of rows) {
    const { id, data } = convert(row, Timestamp);
    const ref = db.collection(collectionName).doc(id);
    const wasCreated = await db.runTransaction(async (transaction) => {
      const current = await transaction.get(ref);
      if (current.exists) return false;
      transaction.create(ref, data);
      return true;
    });
    if (wasCreated) imported += 1;
    else skipped += 1;
  }
  return { imported, skipped };
}

async function importBackup(filePath) {
  const backupPath = path.resolve(process.cwd(), filePath);
  const backup = JSON.parse(await readFile(backupPath, "utf8"));
  if (
    backup?.formatVersion !== 1 ||
    !Array.isArray(backup.dailyLevels) ||
    !Array.isArray(backup.enquiries)
  ) {
    throw new Error("Backup format is invalid or unsupported.");
  }

  const { db, Timestamp } = await initializeFirestore();
  const levels = await importCollection(
    db,
    Timestamp,
    COLLECTIONS.dailyLevels,
    backup.dailyLevels,
    dailyLevelDocument
  );
  const enquiries = await importCollection(
    db,
    Timestamp,
    COLLECTIONS.enquiries,
    backup.enquiries,
    enquiryDocument
  );
  console.log(
    `Daily levels: imported ${levels.imported}, left unchanged ${levels.skipped}.`
  );
  console.log(
    `Contact enquiries: imported ${enquiries.imported}, left unchanged ${enquiries.skipped}.`
  );
  console.log("Import finished without modifying or deleting the Supabase source.");
}

const [action, filePath] = process.argv.slice(2);
if (action === "--export" && !filePath) {
  await exportRecords();
} else if (action === "--import" && filePath) {
  await importBackup(filePath);
} else {
  throw new Error(
    "Usage: npm run migrate:supabase -- --export | npm run migrate:supabase -- --import <backup.json>"
  );
}
