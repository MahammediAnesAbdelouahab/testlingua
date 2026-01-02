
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
        serviceAccount = JSON.parse(serviceAccountEnv);
    } catch (e: any) {
        throw new Error(`Failed to parse FIREBASE_SERVICE_ACCOUNT: ${e.message}`);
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
