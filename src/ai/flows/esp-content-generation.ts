'use server';

/**
 * @fileOverview Generates English for Specific Purposes (ESP) lesson content.
 *
 * - generateEspContent - A function that generates ESP lesson chunks.
 * - EspContentGenerationInput - The input type for the generateEspContent function.
 * - EspContentGenerationOutput - The return type for the generateEspContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { LessonChunkGenerationOutput } from '@/lib/types';

const EspContentGenerationInputSchema = z.object({
  field: z.enum(['Business', 'Medical', 'Legal', 'Engineering', 'Hospitality'])
    .describe('The professional field for the ESP content.'),
  topic: z.string().describe('The specific topic within the professional field.'),
  chunkCount: z.coerce.number().min(2).max(8).default(4).describe('The number of chunks to generate.'),
});
export type EspContentGenerationInput = z.infer<typeof EspContentGenerationInputSchema>;

export type EspContentGenerationOutput = LessonChunkGenerationOutput;


export async function generateEspContent(input: EspContentGenerationInput): Promise<EspContentGenerationOutput> {
  return generateEspContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'espContentGenerationPrompt',
  input: { schema: EspContentGenerationInputSchema },
  output: { schema: z.custom<EspContentGenerationOutput>() },
  prompt: `You are an expert curriculum designer specializing in English for Specific Purposes (ESP).
  Your task is to create a series of {{chunkCount}} lesson chunks for a specific professional scenario.

  The content should be at an intermediate English level (B1-B2), focusing on practical, functional language.
  
  Field: {{field}}
  Topic: "{{topic}}"

  Generate a mix of "text" chunks (for explanations, key phrases, or sample dialogues) and "mcq" chunks (for checking comprehension).

  Example for Medical/Symptoms: A text chunk could be a dialogue between a doctor and patient. An MCQ could ask what the best response is in a certain situation.
  Example for Business/Negotiation: A text chunk could list key phrases for making a proposal. An MCQ could test understanding of a negotiation tactic.

  Return the chunks as a JSON object.
  `,
});

const generateEspContentFlow = ai.defineFlow(
  {
    name: 'generateEspContentFlow',
    inputSchema: EspContentGenerationInputSchema,
    outputSchema: z.custom<EspContentGenerationOutput>(),
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
