import { NextRequest, NextResponse } from "next/server";
import { authorizeAdminApi } from "@/lib/admin/api";
import { getFirebaseAdminFirestore } from "@/lib/firebase/admin";
import { FIRESTORE_COLLECTIONS } from "@/lib/firebase/collections";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authorizationError = authorizeAdminApi(request);
  if (authorizationError) return authorizationError;

  const { id } = await context.params;
  if (!id || id.includes("/")) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  try {
    const ref = getFirebaseAdminFirestore()
      .collection(FIRESTORE_COLLECTIONS.contactEnquiries)
      .doc(id);
    const existing = await ref.get();
    if (!existing.exists) {
      return NextResponse.json({ error: "Contact enquiry not found." }, { status: 404 });
    }
    await ref.delete();
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete contact enquiry." },
      { status: 500 }
    );
  }
}
