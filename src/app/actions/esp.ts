'use server';

import { generateEspContent, EspContentGenerationInput } from '@/ai/flows/esp-content-generation';

/**
 * Server action to generate ESP lesson chunks using the AI flow.
 */
export async function createEspLessonWithAI(input: EspContentGenerationInput) {
    try {
        const result = await generateEspContent(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in createEspLessonWithAI server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}
