import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { requestAddress } from "@/lib/admin/auth";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";

export const dynamic = "force-dynamic";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 5;
const submissionAttempts = new Map<string, { count: number; resetAt: number }>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string | null {
  if (value === undefined || value === null) return "";
  return typeof value === "string" ? value.trim() : null;
}

function checkRateLimit(address: string): number {
  const now = Date.now();
  const current = submissionAttempts.get(address);

  if (!current || current.resetAt <= now) {
    submissionAttempts.set(address, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    if (submissionAttempts.size > 2000) {
      for (const [key, attempt] of submissionAttempts) {
        if (attempt.resetAt <= now) submissionAttempts.delete(key);
      }
      if (submissionAttempts.size > 2000) {
        const oldestKey = submissionAttempts.keys().next().value;
        if (oldestKey) submissionAttempts.delete(oldestKey);
      }
    }
    return 0;
  }

  if (current.count >= MAX_SUBMISSIONS_PER_WINDOW) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1000));
  }

  current.count += 1;
  return 0;
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_000) {
    return NextResponse.json({ error: "The enquiry is too large." }, { status: 413 });
  }

  const retryAfter = checkRateLimit(requestAddress(request));
  if (retryAfter) {
    return NextResponse.json(
      { error: "Too many enquiries. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid enquiry request." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return NextResponse.json({ error: "Invalid enquiry request." }, { status: 400 });
  }

  const name = readText(body.name);
  const email = readText(body.email);
  const phone = readText(body.phone);
  const subject = readText(body.subject);
  const message = readText(body.message);

  if (
    name === null ||
    name.length < 2 ||
    name.length > 100 ||
    email === null ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone === null ||
    phone.length > 30 ||
    subject === null ||
    subject.length > 120 ||
    message === null ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return NextResponse.json(
      { error: "Check the name, email, optional contact details, and message fields." },
      { status: 400 }
    );
  }

  try {
    const ref = getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.contactEnquiries)
      .doc();
    await ref.create({
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
      status: "new",
      adminNotes: null,
      createdAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ submitted: true }, { status: 201 });
  } catch (error) {
    console.error("Unable to save contact enquiry.", error);
    return NextResponse.json(
      { error: "Unable to save your enquiry right now. Please try again later." },
      { status: 500 }
    );
  }
}
