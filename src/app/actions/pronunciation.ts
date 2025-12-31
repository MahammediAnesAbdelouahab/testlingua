'use server';

import { analyzeSpeechAndProvideFeedback } from "@/ai/flows/pronunciation-analysis";

export async function analyzePronunciation(audioDataUri: string, targetSentence: string) {
    try {
        const result = await analyzeSpeechAndProvideFeedback({ audioDataUri, targetSentence });
        return result;
    } catch (error) {
        console.error('Error in analyzePronunciation server action:', error);
        // We re-throw the original error so the client-side catch block can handle it
        // and display a more specific message to the user.
        throw error;
    }
}
