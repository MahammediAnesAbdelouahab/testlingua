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
  score: z.number().min(0).max(100).describe('An overall score from 0 to 100, where 100 is a perfect match.'),
  overallFeedback: z.string().describe('A one-sentence summary of the feedback, highlighting strengths and key areas for improvement.'),
  transcript: z.string().describe('The transcribed text of what the user actually said.'),
  words: z
    .array(z.object({word: z.string(), isCorrect: z.boolean()}))
    .describe('An array of objects representing the words in the target sentence. The isCorrect property should be true if the user pronounced the word correctly and false otherwise. This array should match the words in the original target sentence.'),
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
  prompt: `You are an expert AI language pronunciation coach. Your task is to analyze a user's speech and provide detailed, constructive feedback.

The user was asked to say the following sentence:
"{{targetSentence}}"

You have been given an audio recording of the user speaking.
First, transcribe the user's speech from the provided audio. The transcription result must be stored in the 'transcript' output field.

Audio to transcribe:
{{media url=audioDataUri}}

After transcribing, meticulously compare the user's transcription to the target sentence. Based on this comparison, you must provide the following structured feedback:

1.  **Words**: This is the most critical part. Produce an array of objects. Each object must contain a 'word' from the *original target sentence* and a boolean 'isCorrect' property. The word must be from the original sentence, not the user's transcript. Mark 'isCorrect' as 'false' if the user's pronunciation of that word was incorrect, if they skipped the word, or if they said a different word in its place. Otherwise, mark it 'true'. The final array must contain every word from the original target sentence.

2.  **Score**: Provide an overall score from 0 to 100. This score should primarily be based on the percentage of correctly pronounced words from the 'words' array. A perfect transcript should result in a score of 100. A transcript where half the words are incorrect should be around 50.

3.  **Overall Feedback**: Write a concise, one-sentence summary. If the score is high, be encouraging. If the score is low, be encouraging but also point to the need for practice on the incorrect words.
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
    const {output} = await prompt(input, {model: googleAI.model('gemini-1.5-pro-latest')});
    return output!;
  }
);
