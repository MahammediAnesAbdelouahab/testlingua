
'use server';

/**
 * @fileOverview Automatically generates lesson chunks from a topic and difficulty level.
 *
 * - generateLessonChunks - A function that generates lesson chunks.
 * - LessonChunkGenerationInput - The input type for the generateLessonChunks function.
 * - LessonChunkGenerationOutput - The return type for the generateLessonChunks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LessonChunkGenerationInputSchema = z.object({
  topic: z.string().describe('The topic of the lesson.'),
  chunkCount: z.number().min(1).max(10).default(3).describe('The number of chunks to generate'),
});
export type LessonChunkGenerationInput = z.infer<typeof LessonChunkGenerationInputSchema>;

const LessonChunkGenerationOutputSchema = z.object({
  chunks: z.array(
    z.object({
      type: z.enum(['text', 'mcq']).describe('The type of the lesson chunk.'),
      content: z.string().describe('The content of the lesson chunk.'),
      options: z.array(z.string()).optional().describe('The options for a multiple-choice question, if applicable.'),
      answer: z.string().optional().describe('The answer to the multiple-choice question, if applicable.'),
    })
  ).describe('The generated lesson chunks.'),
});
export type LessonChunkGenerationOutput = z.infer<typeof LessonChunkGenerationOutputSchema>;

export async function generateLessonChunks(input: LessonChunkGenerationInput): Promise<LessonChunkGenerationOutput> {
  return generateLessonChunksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'lessonChunkGenerationPrompt',
  input: {schema: LessonChunkGenerationInputSchema},
  output: {schema: LessonChunkGenerationOutputSchema},
  prompt: `You are an expert curriculum designer helping a subject-matter expert adapt their material for an English-language classroom.

  Generate {{chunkCount}} lesson chunks for a lesson on the topic of "{{topic}}".

  The content should be at an intermediate English level (roughly B1-B2), suitable for students learning a new academic subject. Keep language clear and concise.

  Each chunk should be of type "text" (for explanations) or "mcq" (for checking comprehension).

  If the chunk is of type "mcq", generate 3-5 plausible options and mark the correct answer.

  Return the chunks in the following JSON format:
  {{output}}
  `,
});

const generateLessonChunksFlow = ai.defineFlow(
  {
    name: 'generateLessonChunksFlow',
    inputSchema: LessonChunkGenerationInputSchema,
    outputSchema: LessonChunkGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
