import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE,
  allowLoginAttempt,
  clearLoginAttempts,
  createAdminSessionToken,
  credentialsMatch,
  isValidAdminSession,
  loginRetrySeconds,
  requestAddress,
} from "@/lib/admin/auth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const authenticated = isValidAdminSession(
      request.cookies.get(ADMIN_SESSION_COOKIE)?.value
    );
    return NextResponse.json({ authenticated });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to verify admin session.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const address = requestAddress(request);
  if (!allowLoginAttempt(address)) {
    const retryAfter = loginRetrySeconds(address);
    return NextResponse.json(
      { error: "Too many sign-in attempts. Try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid sign-in request." }, { status: 400 });
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("username" in body) ||
    !("password" in body) ||
    typeof body.username !== "string" ||
    typeof body.password !== "string" ||
    body.username.length > 200 ||
    body.password.length > 200
  ) {
    return NextResponse.json({ error: "Enter a username and password." }, { status: 400 });
  }

  try {
    if (!credentialsMatch(body.username, body.password)) {
      return NextResponse.json({ error: "Incorrect username or password." }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true });
    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: createAdminSessionToken(),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ADMIN_SESSION_MAX_AGE,
    });
    clearLoginAttempts(address);
    return response;
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to sign in.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
