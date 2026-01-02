'use server';

import 'dotenv/config';
import { getFirebaseAdmin } from '@/firebase/admin';

export async function upgradeToTeacher(uid: string) {
    try {
        const { auth, firestore } = getFirebaseAdmin();
        
        // Option 1: Set custom claim
        await auth.setCustomUserClaims(uid, { role: 'teacher' });

        // Option 2: Update Firestore document (more explicit for this app's structure)
        const userDocRef = firestore.collection('users').doc(uid);
        await userDocRef.update({ role: 'teacher' });

        return { success: true, message: "User role updated to teacher." };
    } catch (error: any) {
        console.error("Error in upgradeToTeacher server action:", error);
        // It's crucial to log the actual error on the server
        return { success: false, error: "An unexpected error occurred. Please check server logs." };
    }
}
