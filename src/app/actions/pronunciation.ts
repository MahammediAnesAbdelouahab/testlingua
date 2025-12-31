'use server';

import { analyzeSpeechAndProvideFeedback, AnalyzeSpeechAndProvideFeedbackInput } from '@/ai/flows/pronunciation-analysis';

export async function analyzePronunciation(input: AnalyzeSpeechAndProvideFeedbackInput) {
    try {
        const result = await analyzeSpeechAndProvideFeedback(input);
        return result;
    } catch (error: any) {
        console.error('Error in analyzePronunciation server action:', error);
        // We re-throw the error so the client-side catch block can handle it.
        // This ensures the user gets a notification even if the server action fails.
        throw error;
    }
}
