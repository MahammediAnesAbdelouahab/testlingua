
'use server';

import 'dotenv/config'; // Ensure server-side environment variables are loaded
import { getFirebaseAdmin } from '@/firebase/admin';
import { revalidatePath } from 'next/cache';

const TEACHER_SECRET_CODE = 'TEACHER';

export async function upgradeToTeacher(userId: string, code: string) {
  if (code !== TEACHER_SECRET_CODE) {
    return { success: false, error: 'Invalid secret code.' };
  }

  try {
    const { firestore: adminFirestore } = getFirebaseAdmin();
    
    const userDocRef = adminFirestore.collection('users').doc(userId);
    await userDocRef.update({
      role: 'teacher',
    });
    
    // Revalidate paths to ensure data is fresh on the client
    revalidatePath('/dashboard/profile', 'page');
    revalidatePath('/dashboard', 'page');
    revalidatePath('/', 'page');
    
    return { success: true };
  } catch (error: any) {
    console.error('Error upgrading to teacher:', error);
    return { success: false, error: 'An unexpected error occurred. Please check server logs.' };
  }
}
