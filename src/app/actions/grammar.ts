'use server';

import { correctGrammar, GrammarCorrectionInput } from '@/ai/flows/grammar-correction';

/**
 * Server action to correct grammar using the AI flow.
 */
export async function checkGrammarWithAI(input: GrammarCorrectionInput) {
    try {
        const result = await correctGrammar(input);
        return { success: true, data: result };
    } catch (error: any) {
        console.error('Error in checkGrammarWithAI server action:', error);
        return { success: false, error: error.message || 'An unknown error occurred.' };
    }
}
