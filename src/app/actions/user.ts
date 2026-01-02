
'use server';

import 'dotenv/config'; // Ensure server-side environment variables are loaded
import { getFirestore } from 'firebase-admin/firestore';
import { revalidatePath } from 'next/cache';
import { getFirebaseAdmin } from '@/firebase/admin';

const TEACHER_SECRET_CODE = 'TEACHER';

export async function upgradeToTeacher(userId: string, code: string) {
  if (code !== TEACHER_SECRET_CODE) {
    return { success: false, error: 'Invalid secret code.' };
  }

  try {
    // getFirebaseAdmin will now correctly initialize with credentials
    const { firestore: adminFirestore } = getFirebaseAdmin();
    
    // Use the admin firestore instance to update the user document
    const userDocRef = adminFirestore.collection('users').doc(userId);
    await userDocRef.update({
      role: 'teacher',
    });
    
    // Revalidate paths to clear server-side caches
    revalidatePath('/dashboard/profile');
    revalidatePath('/dashboard');
    
    return { success: true };
  } catch (error: any) {
    console.error('Error upgrading to teacher:', error);
    // Provide a more specific error in logs if available, but generic to user.
    return { success: false, error: 'An unexpected error occurred. Please check server logs.' };
  }
}
