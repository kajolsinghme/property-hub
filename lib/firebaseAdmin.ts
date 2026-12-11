import { getApp, getApps, initializeApp } from "firebase-admin";
import { getAuth } from "firebase-admin/auth";
import { cert } from "firebase-admin/app";

const firebaseAdminConfig = {
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
};

const app = getApps().length ? getApp() : initializeApp(firebaseAdminConfig);

export const auth = getAuth(app);
