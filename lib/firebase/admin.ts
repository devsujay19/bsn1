import "server-only";

import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

const ADMIN_APP_NAME = "infovibex-admin";
let adminApp: App | null = null;

function getFirebaseAdminApp(): App {
  if (adminApp) return adminApp;

  const existing = getApps().find((app) => app.name === ADMIN_APP_NAME);
  if (existing) {
    adminApp = existing;
    return existing;
  }

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n").trim();
  const missing = [
    !projectId ? "FIREBASE_ADMIN_PROJECT_ID" : null,
    !clientEmail ? "FIREBASE_ADMIN_CLIENT_EMAIL" : null,
    !privateKey ? "FIREBASE_ADMIN_PRIVATE_KEY" : null,
  ].filter((value): value is string => value !== null);

  if (missing.length) {
    throw new Error(`Missing Firebase Admin configuration: ${missing.join(", ")}.`);
  }
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("Firebase Admin credentials are incomplete.");
  }

  adminApp = initializeApp(
    {
      credential: cert({ projectId, clientEmail, privateKey }),
      projectId,
    },
    ADMIN_APP_NAME
  );
  return adminApp;
}

export function getFirebaseAdminFirestore(): Firestore {
  return getFirestore(getFirebaseAdminApp());
}
