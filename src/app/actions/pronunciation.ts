'use server';

import { analyzeSpeechAndProvideFeedback, AnalyzeSpeechAndProvideFeedbackInput } from '@/ai/flows/pronunciation-analysis';

export async function analyzePronunciation(input: AnalyzeSpeechAndProvideFeedbackInput) {
    try {
        const result = await analyzeSpeechAndProvideFeedback(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in analyzePronunciation server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}
