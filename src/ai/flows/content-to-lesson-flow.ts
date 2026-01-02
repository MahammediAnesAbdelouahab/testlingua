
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
  learningObjective: z.string().describe('The specific goal of the lesson. What should students be able to do after?'),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The estimated English proficiency of the students.'),
  interactivityLevel: z.enum(['Low', 'Medium', 'High']).describe('The desired level of student interaction (Low: lecture-focused, High: activity-focused).')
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
  prompt: `You are an expert curriculum designer. A subject-matter expert has provided you with text content and some lesson parameters. Your task is to convert this into a structured lesson plan suitable for English language learners.

  **Lesson Parameters:**
  - **Learning Objective:** {{{learningObjective}}}
  - **Audience's English Level:** {{{audienceLevel}}}
  - **Desired Interactivity:** {{{interactivityLevel}}}

  **Your Task:**
  1.  **Create a Title:** Generate a concise title for the lesson based on the raw content.
  2.  **Structure into Sections:** Divide the lesson into logical sections (e.g., Introduction, Core Concept, Example, Activity, Conclusion). For each section, provide a `title` and an `estimatedMinutes`.
  3.  **Adapt Content:** For each section, break the raw content down into digestible "text" chunks. Simplify vocabulary and sentence structure to match the specified **Audience Level**.
  4.  **Incorporate Interaction:**
      - After every 1-2 text chunks, create a multiple-choice question ("mcq") chunk to check for understanding. MCQs should have 3-4 options, a correct answer, and an explanation.
      - Based on the **Interactivity Level**, suggest other activities. For 'High' interactivity, you could suggest a "text" chunk that prompts a group discussion or a short practical exercise.
  5.  **Ensure Alignment:** The entire lesson plan, from activities to questions, must align with the stated **Learning Objective**.

  Return the full lesson plan as a JSON object.

  **Raw Content to be converted:**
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
