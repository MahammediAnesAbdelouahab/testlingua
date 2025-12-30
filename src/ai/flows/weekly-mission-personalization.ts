'use server';

/**
 * @fileOverview A flow that personalizes weekly learning missions for users.
 *
 * - personalizeWeeklyMission - A function that generates a personalized weekly learning mission.
 * - PersonalizeWeeklyMissionInput - The input type for the personalizeWeeklyMission function.
 * - PersonalizeWeeklyMissionOutput - The return type for the personalizeWeeklyMission function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeWeeklyMissionInputSchema = z.object({
  userDisplayName: z.string().describe('The display name of the user.'),
  userXP: z.number().describe('The current XP of the user.'),
  userStreak: z.number().describe('The current streak of the user.'),
  learningGoals: z.string().describe('The learning goals of the user.'),
  pastActivity: z.string().describe('The past learning activity of the user.'),
});
export type PersonalizeWeeklyMissionInput = z.infer<typeof PersonalizeWeeklyMissionInputSchema>;

const PersonalizeWeeklyMissionOutputSchema = z.object({
  missionTitle: z.string().describe('The title of the personalized weekly mission.'),
  missionDescription: z.string().describe('A detailed description of the personalized weekly mission.'),
  xpReward: z.number().describe('The XP reward for completing the mission.'),
  completionPercentage: z.number().describe('The quick progress bar percentage for weekly mission completion (0–100%).'),
});
export type PersonalizeWeeklyMissionOutput = z.infer<typeof PersonalizeWeeklyMissionOutputSchema>;

export async function personalizeWeeklyMission(input: PersonalizeWeeklyMissionInput): Promise<PersonalizeWeeklyMissionOutput> {
  return personalizeWeeklyMissionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeWeeklyMissionPrompt',
  input: {schema: PersonalizeWeeklyMissionInputSchema},
  output: {schema: PersonalizeWeeklyMissionOutputSchema},
  prompt: `You are an AI assistant that personalizes weekly language learning missions for users.

  Consider the following information about the user:
  - Display Name: {{{userDisplayName}}}
  - XP: {{{userXP}}}
  - Streak: {{{userStreak}}}
  - Learning Goals: {{{learningGoals}}}
  - Past Activity: {{{pastActivity}}}

  Generate a personalized weekly learning mission that is engaging and aligned with the user's goals and past activity. Set a completionPercentage for the user's smart dashboard header to ensure it does not exceed 100.

  Output the mission in the following JSON format:
  {
    "missionTitle": "string",
    "missionDescription": "string",
    "xpReward": number,
    "completionPercentage": number
  }`,
});

const personalizeWeeklyMissionFlow = ai.defineFlow(
  {
    name: 'personalizeWeeklyMissionFlow',
    inputSchema: PersonalizeWeeklyMissionInputSchema,
    outputSchema: PersonalizeWeeklyMissionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
