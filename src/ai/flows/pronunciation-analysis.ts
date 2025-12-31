'use server';
/**
 * @fileOverview Analyzes user speech, compares it to a target sentence, and provides detailed feedback.
 *
 * - analyzeSpeechAndProvideFeedback - A function that analyzes speech and provides feedback.
 * - AnalyzeSpeechAndProvideFeedbackInput - The input type for the analyzeSpeechAndProvideFeedback function.
 * - AnalyzeSpeechAndProvideFeedbackOutput - The return type for the analyzeSpeechAndProvideFeedback function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import wav from 'wav';

const AnalyzeSpeechAndProvideFeedbackInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "A recording of the user's speech, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetSentence: z.string().describe('The target sentence to compare the speech to.'),
});
export type AnalyzeSpeechAndProvideFeedbackInput = z.infer<
  typeof AnalyzeSpeechAndProvideFeedbackInputSchema
>;

const AnalyzeSpeechAndProvideFeedbackOutputSchema = z.object({
  score: z.number().describe('An overall score from 0 to 100.'),
  overallFeedback: z.string().describe('A one-sentence summary of the feedback.'),
  transcript: z.string().describe('The transcribed text.'),
  words: z
    .array(z.object({word: z.string(), isCorrect: z.boolean()}))
    .describe('The transcribed words and whether they were pronounced correctly.'),
});

export type AnalyzeSpeechAndProvideFeedbackOutput = z.infer<
  typeof AnalyzeSpeechAndProvideFeedbackOutputSchema
>;

export async function analyzeSpeechAndProvideFeedback(
  input: AnalyzeSpeechAndProvideFeedbackInput
): Promise<AnalyzeSpeechAndProvideFeedbackOutput> {
  return analyzeSpeechAndProvideFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpeechAndProvideFeedbackPrompt',
  input: {schema: AnalyzeSpeechAndProvideFeedbackInputSchema},
  output: {schema: AnalyzeSpeechAndProvideFeedbackOutputSchema},
  prompt: `You are an AI language learning assistant. Your task is to analyze a user's speech and provide feedback.

The user was asked to say the following sentence:
"{{targetSentence}}"

You have been given an audio recording of the user speaking.
First, transcribe the user's speech from the provided audio. The transcription result should be stored in the 'transcript' output field.

Audio to transcribe:
{{media url=audioDataUri}}

After transcribing, compare the user's speech (the transcription) to the target sentence. Based on this comparison, provide the following feedback:
1.  **Score**: Provide an overall score from 0 to 100 based on a combination of accuracy and fluency.
2.  **Overall Feedback**: A one-sentence summary of the feedback.
3.  **Words**: An array of objects, where each object has a 'word' and 'isCorrect' property. Compare the transcription to the target sentence to determine correctness for each word. If the user's word is different from the target, mark it as incorrect.
`,
});

const analyzeSpeechAndProvideFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeSpeechAndProvideFeedbackFlow',
    inputSchema: AnalyzeSpeechAndProvideFeedbackInputSchema,
    outputSchema: AnalyzeSpeechAndProvideFeedbackOutputSchema,
  },
  async input => {
    // Use a model that supports audio input.
    const {output} = await prompt(input, {model: googleAI.model('gemini-1.5-pro')});
    return output!;
  }
);
