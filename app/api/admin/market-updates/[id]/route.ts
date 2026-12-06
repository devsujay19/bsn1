import { FieldValue } from "firebase-admin/firestore";
import { NextRequest, NextResponse } from "next/server";
import { authorizeAdminApi } from "@/lib/admin/api";
import {
  parseMarketUpdateInput,
  type AdminDocumentInput,
} from "@/lib/admin/firestore-input";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  const { id } = await context.params;
  if (!id || id.includes("/")) {
    return NextResponse.json({ error: "Invalid market-update ID." }, { status: 400 });
  }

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
      .doc(id);
    const existing = await ref.get();
    if (!existing.exists) {
      return NextResponse.json({ error: "Market update not found." }, { status: 404 });
    }
    const existingData = existing.data();
    await ref.set({
      ...data,
      createdAt: existingData?.createdAt || FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      ...(data.status === "published"
        ? { publishedAt: existingData?.publishedAt || FieldValue.serverTimestamp() }
        : {}),
    });
    return NextResponse.json({ id });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update market update." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  const { id } = await context.params;
  if (!id || id.includes("/")) {
    return NextResponse.json({ error: "Invalid market-update ID." }, { status: 400 });
  }

  try {
    const ref = getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.marketUpdates)
      .doc(id);
    const existing = await ref.get();
    if (!existing.exists) {
      return NextResponse.json({ error: "Market update not found." }, { status: 404 });
    }
    await ref.delete();
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete market update." },
      { status: 500 }
    );
  }
}
