"use client";

import {
  getApps,
  initializeApp,
  type FirebaseApp,
  type FirebaseOptions,
} from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const CLIENT_APP_NAME = "infovibex-web";

function getFirebaseClientApp(): FirebaseApp {
  const existing = getApps().find((app) => app.name === CLIENT_APP_NAME);
  if (existing) return existing;

  const values: FirebaseOptions = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim(),
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim(),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim(),
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim(),
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim(),
  };
  const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim();
  if (storageBucket) values.storageBucket = storageBucket;
  const missing = Object.entries(values)
    .filter(([, value]) => !value)
    .map(([key]) => {
      const envNames: Record<string, string> = {
        apiKey: "NEXT_PUBLIC_FIREBASE_API_KEY",
        authDomain: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
        projectId: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
        messagingSenderId: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
        appId: "NEXT_PUBLIC_FIREBASE_APP_ID",
      };
      return envNames[key];
    });

  if (missing.length) {
    throw new Error(`Missing Firebase web configuration: ${missing.join(", ")}.`);
  }

  return initializeApp(values, CLIENT_APP_NAME);
}

export function getFirebaseFirestore(): Firestore {
  return getFirestore(getFirebaseClientApp());
}

