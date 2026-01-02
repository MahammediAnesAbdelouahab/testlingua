'use server';

/**
 * @fileOverview Converts a raw block of text content into a structured lesson flow.
 *
 * - generateContentFlow - A function that converts text to lesson chunks.
 * - ContentFlowGenerationInput - The input type for the function.
 * - ContentFlowGenerationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import type { LessonChunkGenerationOutput } from '@/lib/types';


const ContentFlowGenerationInputSchema = z.object({
  rawContent: z.string().min(50, { message: "Content must be at least 50 characters."}).describe('The raw text content provided by the teacher.'),
});
export type ContentFlowGenerationInput = z.infer<typeof ContentFlowGenerationInputSchema>;

export type ContentFlowGenerationOutput = LessonChunkGenerationOutput;

export async function generateContentFlow(input: ContentFlowGenerationInput): Promise<ContentFlowGenerationOutput> {
  return generateContentFlowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentToLessonFlowPrompt',
  input: {schema: ContentFlowGenerationInputSchema},
  output: {schema: z.custom<ContentFlowGenerationOutput>()},
  prompt: `You are an expert curriculum designer. A subject-matter expert has provided you with the following text content. Your task is to convert this content into a structured lesson flow suitable for intermediate English language learners (B1-B2 level).

  Analyze the provided text. Break it down into logical, digestible "text" chunks. After every 1-2 text chunks, create a multiple-choice question ("mcq") chunk to check for understanding of the preceding information.

  The MCQs should be directly based on the content from the text. For each MCQ, provide 3-4 options and indicate the correct answer. Also provide a brief explanation for the correct answer.

  Return the full lesson as a JSON object containing an array of chunks.

  Raw Content to be converted:
  ---
  {{{rawContent}}}
  ---
  `,
});

const generateContentFlowFlow = ai.defineFlow(
  {
    name: 'generateContentFlowFlow',
    inputSchema: ContentFlowGenerationInputSchema,
    outputSchema: z.custom<ContentFlowGenerationOutput>(),
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
