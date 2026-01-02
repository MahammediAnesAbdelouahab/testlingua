'use server';

/**
 * @fileOverview An AI flow to correct grammar in a given text and provide explanations.
 *
 * - correctGrammar - A function that analyzes text and returns corrections.
 * - GrammarCorrectionInput - The input type for the function.
 * - GrammarCorrectionOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GrammarCorrectionInputSchema = z.object({
  text: z.string().min(1, 'Text to correct cannot be empty.'),
});
export type GrammarCorrectionInput = z.infer<typeof GrammarCorrectionInputSchema>;

const CorrectionSchema = z.object({
    explanation: z.string().describe("A clear and simple explanation of the grammar error and why the correction was made."),
    originalFragment: z.string().describe("The specific part of the original text that was incorrect."),
    correctedFragment: z.string().describe("The corrected version of that specific part."),
});

const GrammarCorrectionOutputSchema = z.object({
  correctedText: z.string().describe('The full, corrected version of the text.'),
  corrections: z.array(CorrectionSchema).describe('A list of corrections made to the original text.'),
});
export type GrammarCorrectionOutput = z.infer<typeof GrammarCorrectionOutputSchema>;

export async function correctGrammar(input: GrammarCorrectionInput): Promise<GrammarCorrectionOutput> {
  return correctGrammarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'grammarCorrectionPrompt',
  input: { schema: GrammarCorrectionInputSchema },
  output: { schema: GrammarCorrectionOutputSchema },
  prompt: `You are an expert English grammar teacher. Analyze the following text for grammatical errors, spelling mistakes, and awkward phrasing.

Your task is to provide two things:
1.  A fully 'correctedText' version of the entire passage.
2.  An array of 'corrections'. Each item in the array should contain:
    - 'explanation': A simple, easy-to-understand reason for the change. Explain the grammar rule.
    - 'originalFragment': The exact piece of text that was wrong.
    - 'correctedFragment': The new, correct piece of text that replaced the original.

Analyze the following text:
---
{{{text}}}
---
`,
});

const correctGrammarFlow = ai.defineFlow(
  {
    name: 'correctGrammarFlow',
    inputSchema: GrammarCorrectionInputSchema,
    outputSchema: GrammarCorrectionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
