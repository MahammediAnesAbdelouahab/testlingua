'use server';

/**
 * @fileOverview Provides a CV headline suggestion based on job title and experience.
 *
 * - suggestCvHeadline - A function that suggests a CV headline.
 * - CvHeadlineSuggestionInput - The input type for the suggestCvHeadline function.
 * - CvHeadlineSuggestionOutput - The return type for the suggestCvHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CvHeadlineSuggestionInputSchema = z.object({
  jobTitle: z.string().describe('The job title of the user.'),
  experience: z.string().describe('A brief description of the user\u2019s experience.'),
});
export type CvHeadlineSuggestionInput = z.infer<typeof CvHeadlineSuggestionInputSchema>;

const CvHeadlineSuggestionOutputSchema = z.object({
  headline: z.string().describe('A suggested professional headline for the CV.'),
});
export type CvHeadlineSuggestionOutput = z.infer<typeof CvHeadlineSuggestionOutputSchema>;

export async function suggestCvHeadline(input: CvHeadlineSuggestionInput): Promise<CvHeadlineSuggestionOutput> {
  return suggestCvHeadlineFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cvHeadlineSuggestionPrompt',
  input: {schema: CvHeadlineSuggestionInputSchema},
  output: {schema: CvHeadlineSuggestionOutputSchema},
  prompt: `You are a career expert. Generate a professional headline for a CV based on the job title and experience provided.

Job Title: {{{jobTitle}}}
Experience: {{{experience}}}

Headline:`,
});

const suggestCvHeadlineFlow = ai.defineFlow(
  {
    name: 'suggestCvHeadlineFlow',
    inputSchema: CvHeadlineSuggestionInputSchema,
    outputSchema: CvHeadlineSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
