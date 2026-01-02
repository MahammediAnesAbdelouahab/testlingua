
import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const ADMIN_APP_NAME = 'firebase-admin-app-linguasphere';

// This function initializes and returns the admin app instance.
// It ensures that the app is only initialized once.
function getInitializedAdminApp(): App {
    // Find the existing admin app if it has already been initialized
    const existingApp = getApps().find(app => app.name === ADMIN_APP_NAME);
    if (existingApp) {
        return existingApp;
    }

    // If no admin app exists, create a new one.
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

// Export a function that returns the admin services.
export function getFirebaseAdmin() {
    const app = getInitializedAdminApp();
    return {
        app,
        firestore: getFirestore(app),
        auth: getAuth(app)
    };
}
