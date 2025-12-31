'use server';

/**
 * @fileOverview Provides pronunciation analysis for a given audio and reference text.
 *
 * - analyzePronunciation - A function that analyzes pronunciation.
 * - PronunciationAnalysisInput - The input type for the analyzePronunciation function.
 * - PronunciationAnalysisOutput - The return type for the analyzePronunciation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const PronunciationAnalysisInputSchema = z.object({
  audioDataUri: z.string().describe('The audio recording as a data URI.'),
  referenceText: z.string().describe('The text the user was supposed to say.'),
});
export type PronunciationAnalysisInput = z.infer<typeof PronunciationAnalysisInputSchema>;

const WordFeedbackSchema = z.object({
  word: z.string(),
  feedback: z.string(),
  isCorrect: z.boolean(),
});

const PronunciationAnalysisOutputSchema = z.object({
  transcript: z.string().describe('The transcribed text from the audio.'),
  score: z.number().min(0).max(100).describe('The pronunciation score from 0 to 100.'),
  overallFeedback: z.string().describe('Overall feedback on the pronunciation.'),
  words: z.array(WordFeedbackSchema).describe('Feedback for each word in the reference text.'),
});
export type PronunciationAnalysisOutput = z.infer<typeof PronunciationAnalysisOutputSchema>;

export async function analyzePronunciation(input: PronunciationAnalysisInput): Promise<PronunciationAnalysisOutput> {
  return pronunciationAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'pronunciationAnalysisPrompt',
  input: {schema: PronunciationAnalysisInputSchema},
  output: {schema: PronunciationAnalysisOutputSchema},
  prompt: `You are an expert English pronunciation coach. Your task is to analyze a user's speech and provide detailed feedback.

The user was asked to say the following sentence:
"{{{referenceText}}}"

Here is the user's audio recording:
{{media url=audioDataUri}}

Please perform the following steps:
1.  Transcribe the user's speech from the audio.
2.  Compare the transcription to the reference text.
3.  Calculate a pronunciation score from 0 (very poor) to 100 (perfect). The score should reflect accuracy, clarity, and pacing.
4.  Provide overall feedback on the user's pronunciation, highlighting what they did well and what they can improve.
5.  Provide word-by-word feedback. For each word in the reference text, indicate if it was pronounced correctly and give a brief, helpful tip if it was not. If a word was missed, mark it as incorrect. If an extra word was added, you can ignore it in the word-by-word breakdown but mention it in the overall feedback.

Return the analysis in the specified JSON format.`,
});

const pronunciationAnalysisFlow = ai.defineFlow(
  {
    name: 'pronunciationAnalysisFlow',
    inputSchema: PronunciationAnalysisInputSchema,
    outputSchema: PronunciationAnalysisOutputSchema,
  },
  async input => {
    // Use a model that supports audio input.
    const {output} = await prompt(input, {model: googleAI.model('gemini-1.5-flash-latest')});
    return output!;
  }
);
