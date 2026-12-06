import { NextRequest, NextResponse } from "next/server";
import { authorizeAdminApi } from "@/lib/admin/api";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import type { ContactEnquiryRecord } from "@/lib/types";

export const dynamic = "force-dynamic";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asNullableString(value: unknown): string | null {
  return typeof value === "string" && value ? value : null;
}

function timestampToIso(value: unknown): string | null {
  if (!value || typeof value !== "object" || !("toDate" in value)) return null;
  const toDate = (value as { toDate?: unknown }).toDate;
  if (typeof toDate !== "function") return null;
  const date = toDate.call(value);
  return date instanceof Date && !Number.isNaN(date.getTime())
    ? date.toISOString()
    : null;
}

export async function GET(request: NextRequest) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  try {
    const snapshot = await getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.contactEnquiries)
      .get();
    const records: ContactEnquiryRecord[] = snapshot.docs
      .map((document) => {
        const data = document.data();
        return {
          id: document.id,
          name: asString(data.name),
          email: asString(data.email),
          phone: asNullableString(data.phone),
          subject: asNullableString(data.subject),
          message: asString(data.message),
          status: asString(data.status) || "new",
          adminNotes: asNullableString(data.adminNotes),
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    return NextResponse.json({ records });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load contact enquiries." },
      { status: 500 }
    );
  }
}
