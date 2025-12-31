'use server';

/**
 * @fileOverview Analyzes a user's spoken answer to an interview question and provides feedback.
 *
 * - analyzeInterviewAnswer - A function that analyzes the user's response.
 * - InterviewAnswerFeedbackInput - The input type for the function.
 * - InterviewAnswerFeedbackOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const InterviewAnswerFeedbackInputSchema = z.object({
  jobTitle: z.string().describe('The target job title for the interview.'),
  interviewQuestion: z.string().describe('The interview question that was asked.'),
  audioDataUri: z
    .string()
    .describe(
      "A recording of the user's spoken answer, as a data URI that must include a MIME type and use Base64 encoding."
    ),
});
export type InterviewAnswerFeedbackInput = z.infer<typeof InterviewAnswerFeedbackInputSchema>;

const InterviewAnswerFeedbackOutputSchema = z.object({
  transcript: z.string().describe("The transcribed text of what the user said."),
  feedback: z
    .string()
    .describe(
      'Constructive feedback on the answer, focusing on clarity, relevance to the question, and structure. Suggest specific improvements.'
    ),
  score: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'An overall score from 0 to 100, based on the quality and relevance of the answer.'
    ),
});
export type InterviewAnswerFeedbackOutput = z.infer<typeof InterviewAnswerFeedbackOutputSchema>;


export async function analyzeInterviewAnswer(input: InterviewAnswerFeedbackInput): Promise<InterviewAnswerFeedbackOutput> {
    return analyzeInterviewAnswerFlow(input);
}


const prompt = ai.definePrompt({
  name: 'interviewAnswerFeedbackPrompt',
  input: { schema: InterviewAnswerFeedbackInputSchema },
  output: { schema: InterviewAnswerFeedbackOutputSchema },
  prompt: `You are an expert career coach providing feedback on a practice interview answer.

Job Role: {{jobTitle}}
Question Asked: "{{interviewQuestion}}"

You have been provided with an audio recording of the user's answer. First, transcribe the user's speech from the audio.

User's Answer (Audio):
{{media url=audioDataUri}}

After transcribing, analyze the transcript. Evaluate the answer based on the following criteria:
1.  **Relevance:** Did the user directly answer the question?
2.  **Clarity & Conciseness:** Was the answer easy to understand? Was it too long or too short?
3.  **Structure:** Did the answer follow a logical structure (e.g., STAR method for behavioral questions)?
4.  **Impact:** Did the user effectively highlight their skills and accomplishments relevant to the '{{jobTitle}}' role?

Based on your analysis, provide:
1.  A full 'transcript' of the user's answer.
2.  Constructive 'feedback' that is encouraging but also provides specific, actionable advice for improvement.
3.  A 'score' from 0-100 reflecting the overall quality of the answer.
`,
});


const analyzeInterviewAnswerFlow = ai.defineFlow(
  {
    name: 'analyzeInterviewAnswerFlow',
    inputSchema: InterviewAnswerFeedbackInputSchema,
    outputSchema: InterviewAnswerFeedbackOutputSchema,
  },
  async (input) => {
    // Use a model that supports audio input.
    const { output } = await prompt(input, { model: googleAI.model('gemini-2.5-pro') });
    return output!;
  }
);
