import "server-only";

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const ADMIN_SESSION_COOKIE = "infovibex_admin_session";
export const ADMIN_SESSION_MAX_AGE = 8 * 60 * 60;

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getCredential(name: "ADMIN_USERNAME" | "ADMIN_PASSWORD"): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing admin configuration: ${name}.`);
  return value;
}

function getSessionSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set to at least 32 characters.");
  }
  return secret;
}

function safeEqual(candidate: string, expected: string): boolean {
  const candidateBuffer = Buffer.from(candidate);
  const expectedBuffer = Buffer.from(expected);
  return (
    candidateBuffer.length === expectedBuffer.length &&
    timingSafeEqual(candidateBuffer, expectedBuffer)
  );
}

export function credentialsMatch(username: string, password: string): boolean {
  const expectedUsername = getCredential("ADMIN_USERNAME");
  const expectedPassword = getCredential("ADMIN_PASSWORD");
  if (process.env.NODE_ENV === "production" && expectedPassword.length < 16) {
    throw new Error("ADMIN_PASSWORD must be at least 16 characters in production.");
  }
  const usernameMatches = safeEqual(username, expectedUsername);
  const passwordMatches = safeEqual(password, expectedPassword);
  return usernameMatches && passwordMatches;
}

export function allowLoginAttempt(key: string): boolean {
  const now = Date.now();
  const current = loginAttempts.get(key);
  if (!current || current.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + LOGIN_WINDOW_MS });
    if (loginAttempts.size > 2000) {
      for (const [entryKey, attempt] of loginAttempts) {
        if (attempt.resetAt <= now) loginAttempts.delete(entryKey);
      }
      if (loginAttempts.size > 2000) {
        const oldestKey = loginAttempts.keys().next().value;
        if (oldestKey) loginAttempts.delete(oldestKey);
      }
    }
    return true;
  }
  if (current.count >= MAX_LOGIN_ATTEMPTS) return false;
  current.count += 1;
  return true;
}

export function clearLoginAttempts(key: string): void {
  loginAttempts.delete(key);
}

export function loginRetrySeconds(key: string): number {
  const current = loginAttempts.get(key);
  if (!current || current.resetAt <= Date.now()) return 0;
  return Math.ceil((current.resetAt - Date.now()) / 1000);
}

export function createAdminSessionToken(): string {
  const expiresAt = Date.now() + ADMIN_SESSION_MAX_AGE * 1000;
  const payload = `${expiresAt}.${randomBytes(16).toString("hex")}`;
  const signature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${signature}`;
}

export function isValidAdminSession(token: string | undefined): boolean {
  if (!token) return false;

  const [expiresAtText, nonce, signature, ...extra] = token.split(".");
  if (!expiresAtText || !nonce || !signature || extra.length > 0) return false;
  const expiresAt = Number(expiresAtText);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Date.now()) return false;

  const payload = `${expiresAtText}.${nonce}`;
  const expectedSignature = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return safeEqual(signature, expectedSignature);
}

export function requestAddress(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return (
    request.headers.get("x-real-ip")?.trim() ||
    forwardedFor?.split(",")[0]?.trim() ||
    "unknown"
  );
}
