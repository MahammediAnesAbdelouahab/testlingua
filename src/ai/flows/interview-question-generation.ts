'use server';

/**
 * @fileOverview Generates interview questions based on a job title and field.
 *
 * - generateInterviewQuestions - A function that generates interview questions.
 * - InterviewQuestionGenerationInput - The input type for the generateInterviewQuestions function.
 * - InterviewQuestionGenerationOutput - The return type for the generateInterviewQuestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InterviewQuestionGenerationInputSchema = z.object({
  jobTitle: z.string().describe('The target job title for the interview.'),
  field: z.string().describe('The industry or field of the job.'),
});
export type InterviewQuestionGenerationInput = z.infer<typeof InterviewQuestionGenerationInputSchema>;

export const InterviewQuestionSchema = z.object({
  type: z.enum(['Behavioral', 'Technical', 'Situational']).describe('The type of the interview question.'),
  question: z.string().describe('The interview question text.'),
});
export type InterviewQuestion = z.infer<typeof InterviewQuestionSchema>;

const InterviewQuestionGenerationOutputSchema = z.object({
  questions: z.array(InterviewQuestionSchema).describe('A list of 5-7 generated interview questions.'),
});
export type InterviewQuestionGenerationOutput = z.infer<typeof InterviewQuestionGenerationOutputSchema>;

export async function generateInterviewQuestions(
  input: InterviewQuestionGenerationInput
): Promise<InterviewQuestionGenerationOutput> {
  return generateInterviewQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewQuestionGenerationPrompt',
  input: { schema: InterviewQuestionGenerationInputSchema },
  output: { schema: InterviewQuestionGenerationOutputSchema },
  prompt: `You are an expert career coach and interview preparer. Your task is to generate a set of 5-7 insightful interview questions for a candidate applying for the role of '{{jobTitle}}' in the '{{field}}' industry.

The questions should be a mix of behavioral, technical, and situational questions.

- **Behavioral questions** should probe past experiences (e.g., "Tell me about a time when...").
- **Technical questions** should assess specific skills relevant to the role.
- **Situational questions** should present a hypothetical scenario (e.g., "What would you do if...").

Please provide a diverse set of questions that would genuinely help a candidate prepare.
`,
});

const generateInterviewQuestionsFlow = ai.defineFlow(
  {
    name: 'generateInterviewQuestionsFlow',
    inputSchema: InterviewQuestionGenerationInputSchema,
    outputSchema: InterviewQuestionGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
