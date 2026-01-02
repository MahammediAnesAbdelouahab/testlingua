
import { initializeApp, getApps, App, cert, AppOptions } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const ADMIN_APP_NAME = 'firebase-admin-app-linguasphere';

function getInitializedAdminApp(): App {
    const existingApp = getApps().find(app => app.name === ADMIN_APP_NAME);
    if (existingApp) {
        return existingApp;
    }

    const serviceAccountEnv = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!serviceAccountEnv) {
        throw new Error("FIREBASE_SERVICE_ACCOUNT environment variable not set.");
    }
    
    let serviceAccount;
    try {
        // The environment variable might be a base64 encoded string or just a plain JSON string.
        // It's safer to try parsing directly, and if that fails, assume it's base64.
        try {
            serviceAccount = JSON.parse(serviceAccountEnv);
        } catch (e) {
            // If direct parsing fails, try decoding from Base64
            const decodedString = Buffer.from(serviceAccountEnv, 'base64').toString('utf-8');
            serviceAccount = JSON.parse(decodedString);
        }
    } catch (e: any) {
        throw new Error(`Failed to parse FIREBASE_SERVICE_ACCOUNT. Ensure it's a valid JSON or a Base64 encoded JSON string. Error: ${e.message}`);
    }

    const appOptions: AppOptions = {
      credential: cert(serviceAccount)
    };

    return initializeApp(appOptions, ADMIN_APP_NAME);
}

export function getFirebaseAdmin() {
    const app = getInitializedAdminApp();
    return {
        app,
        firestore: getFirestore(app),
        auth: getAuth(app)
    };
}
