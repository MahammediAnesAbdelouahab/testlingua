'use server';

import { generateLessonChunks, LessonChunkGenerationInput } from '@/ai/flows/lesson-chunk-generation';

/**
 * Server action to generate lesson chunks using the AI flow.
 * @param input - The topic, level, and chunk count for the lesson.
 * @returns An object with success status and the generated data or an error.
 */
export async function createLessonWithAI(input: LessonChunkGenerationInput) {
    try {
        const result = await generateLessonChunks(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in createLessonWithAI server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}
