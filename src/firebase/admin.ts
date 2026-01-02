import { initializeApp, getApps, App, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

let app: App;

function getAdminApp() {
    if (getApps().length > 0) {
        return getApps()[0];
    }

    const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (!serviceAccount) {
        throw new Error("FIREBASE_SERVICE_ACCOUNT environment variable not set. This is required for server-side actions.");
    }
    
    app = initializeApp({
        credential: cert(JSON.parse(serviceAccount))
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
