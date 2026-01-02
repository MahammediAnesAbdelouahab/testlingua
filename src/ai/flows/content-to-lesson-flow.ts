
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
import type { LessonSection } from '@/lib/types';


const ContentFlowGenerationInputSchema = z.object({
  rawContent: z.string().min(50, { message: "Content must be at least 50 characters."}).describe('The raw text content provided by the teacher.'),
});
export type ContentFlowGenerationInput = z.infer<typeof ContentFlowGenerationInputSchema>;

const ContentFlowGenerationOutputSchema = z.object({
    title: z.string().describe("A concise title for the overall lesson based on the content."),
    sections: z.array(z.custom<LessonSection>())
});
export type ContentFlowGenerationOutput = z.infer<typeof ContentFlowGenerationOutputSchema>;

export async function generateContentFlow(input: ContentFlowGenerationInput): Promise<ContentFlowGenerationOutput> {
  return generateContentFlowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentToLessonFlowPrompt',
  input: {schema: ContentFlowGenerationInputSchema},
  output: {schema: ContentFlowGenerationOutputSchema},
  prompt: `You are an expert curriculum designer. A subject-matter expert has provided you with the following text content. Your task is to convert this content into a structured lesson plan suitable for intermediate English language learners (B1-B2 level).

  Your plan must have a title, and be divided into logical sections. Each section must have a title and an estimated time in minutes.

  For each section, break the content down into digestible "text" chunks. After every 1-2 text chunks, create a multiple-choice question ("mcq") chunk to check for understanding of the preceding information.

  The MCQs should be directly based on the content from the text. For each MCQ, provide 3-4 options, indicate the correct answer, and provide a brief explanation.

  Return the full lesson plan as a JSON object.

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
    outputSchema: ContentFlowGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
