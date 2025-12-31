'use server';

import { analyzeSpeechAndProvideFeedback } from "@/ai/flows/pronunciation-analysis";

export async function analyzePronunciation(audioDataUri: string, targetSentence: string) {
    try {
        const result = await analyzeSpeechAndProvideFeedback({ audioDataUri, targetSentence });
        return result;
    } catch (error) {
        console.error('Error in analyzePronunciation server action:', error);
        // We throw the error so the client-side catch block can handle it.
        // This ensures the user gets a notification even if the server action fails.
        throw new Error('Failed to analyze pronunciation.');
    }
}
