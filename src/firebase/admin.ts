import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

let app: App;

// This is a placeholder for a secure way to get credentials, like secret manager
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : undefined;

function getAdminApp() {
    const existingApps = getApps();
    if (existingApps.length > 0) {
        return existingApps[0];
    }
    if (!serviceAccount) {
        throw new Error("FIREBASE_SERVICE_ACCOUNT environment variable not set. This is required for server-side actions.");
    }

    app = initializeApp({
        credential: cert(serviceAccount)
    });
    return app;
}

export function getFirebaseAdmin() {
    const adminApp = getAdminApp();
    return {
        app: adminApp,
        firestore: getFirestore(adminApp),
        auth: getAuth(adminApp)
    };
}
