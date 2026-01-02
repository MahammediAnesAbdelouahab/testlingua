'use server';

import { doc, updateDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import { getFirebaseAdmin } from '@/firebase/admin';

const TEACHER_SECRET_CODE = 'SUPER-TEACHER-2024';

export async function upgradeToTeacher(userId: string, code: string) {
  if (code !== TEACHER_SECRET_CODE) {
    return { success: false, error: 'Invalid secret code.' };
  }

  try {
    const { firestore } = getFirebaseAdmin();
    const userDocRef = doc(firestore, 'users', userId);
    await updateDoc(userDocRef, {
      role: 'teacher',
    });
    
    // Revalidate the user's data on the client
    revalidatePath('/dashboard/profile', 'page');
    revalidatePath('/dashboard', 'page');
    
    return { success: true };
  } catch (error: any) {
    console.error('Error upgrading to teacher:', error);
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
