import "server-only";

import { NextRequest, NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin/auth";

export function authorizeAdminApi(request: NextRequest): NextResponse | null {
  try {
    if (isValidAdminSession(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
      return null;
    }
    return NextResponse.json({ error: "Sign in to manage Firestore data." }, { status: 401 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to verify admin session." },
      { status: 500 }
    );
  }
}
