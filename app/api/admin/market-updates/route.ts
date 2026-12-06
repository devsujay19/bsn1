import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { authorizeAdminApi } from "@/lib/admin/api";
import {
  parseMarketUpdateInput,
  type AdminDocumentInput,
} from "@/lib/admin/firestore-input";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";
import { marketUpdateToApi } from "@/lib/firebase/public-mappers";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  try {
    const snapshot = await getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.marketUpdates)
      .get();
    const records = snapshot.docs
      .map((document) => marketUpdateToApi(document.id, document.data()))
      .sort((a, b) => b.date.localeCompare(a.date));
    return NextResponse.json({ records });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load market updates." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid market-update request." }, { status: 400 });
  }

  let data: AdminDocumentInput;
  try {
    data = parseMarketUpdateInput(body);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Invalid market-update data." },
      { status: 400 }
    );
  }

  try {
    const ref = getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.marketUpdates)
      .doc();
    const now = FieldValue.serverTimestamp();
    await ref.create({
      ...data,
      createdAt: now,
      updatedAt: now,
      ...(data.status === "published" ? { publishedAt: now } : {}),
    });
    return NextResponse.json({ id: ref.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create market update." },
      { status: 500 }
    );
  }
}
