
import { initializeApp, getApps, App, cert, getApp as getAdminApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const ADMIN_APP_NAME = 'firebase-admin-app';

function createAdminApp(): App {
    const serviceAccountEnv = process.env.FIREBASE_SERVICE_ACCOUNT;
    if (!serviceAccountEnv) {
        throw new Error("FIREBASE_SERVICE_ACCOUNT environment variable not set. This is required for server-side actions.");
    }
    try {
        const serviceAccount = JSON.parse(serviceAccountEnv);
        return initializeApp({
            credential: cert(serviceAccount)
        }, ADMIN_APP_NAME);
    } catch (e: any) {
        throw new Error(`Failed to parse FIREBASE_SERVICE_ACCOUNT or initialize admin app: ${e.message}`);
    }
}

function getInitializedAdminApp(): App {
    const adminApp = getApps().find(app => app.name === ADMIN_APP_NAME);
    if (adminApp) {
        return adminApp;
    }
    return createAdminApp();
}

export function getFirebaseAdmin() {
    const app = getInitializedAdminApp();
    return {
        app,
        firestore: getFirestore(app),
        auth: getAuth(app)
    };
}
