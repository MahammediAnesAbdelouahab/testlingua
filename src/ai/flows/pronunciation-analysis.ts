/**
 * @fileOverview Analyzes user speech, compares it to a target sentence, and provides detailed feedback.
 *
 * - analyzeSpeechAndProvideFeedback - A function that analyzes speech and provides feedback.
 * - AnalyzeSpeechAndProvideFeedbackInput - The input type for the analyzeSpeechAndProvideFeedback function.
 * - AnalyzeSpeechAndProvideFeedbackOutput - The return type for the analyzeSpeechAndProvideFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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
  pronunciationFeedback: z.string().describe('Detailed feedback on pronunciation.'),
  fluencyScore: z.number().describe('A score indicating fluency.'),
  accuracyScore: z.number().describe('A score indicating accuracy.'),
  suggestedCorrection: z.string().describe('A suggested correction for the speech.'),
  recognizedText: z.string().describe('The transcribed text.'),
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
First, transcribe the user's speech from the provided audio. The transcription result should be stored in the 'recognizedText' output field.

Audio to transcribe:
{{media url=audioDataUri}}

After transcribing, compare the user's speech (the transcription) to the target sentence. Based on this comparison, provide the following feedback:
1.  **Pronunciation Feedback**: Give specific feedback on the user's pronunciation.
2.  **Fluency Score**: Rate the user's fluency on a scale from 0 to 1.
3.  **Accuracy Score**: Rate how accurately the user pronounced the sentence compared to the target, on a scale from 0 to 1.
4.  **Suggested Correction**: If there are errors, provide a corrected version or suggestions for improvement.
`,
});

const analyzeSpeechAndProvideFeedbackFlow = ai.defineFlow(
  {
    name: 'analyzeSpeechAndProvideFeedbackFlow',
    inputSchema: AnalyzeSpeechAndProvideFeedbackInputSchema,
    outputSchema: AnalyzeSpeechAndProvideFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
