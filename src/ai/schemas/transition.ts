import {z} from 'zod';

/**
 * @fileOverview Schemas for AI-powered page transitions.
 */

export const GenerateTransitionInputSchema = z.object({
  path: z.string().describe('The URL path of the page the user is navigating to.'),
});
export type GenerateTransitionInput = z.infer<typeof GenerateTransitionInputSchema>;

export const GenerateTransitionOutputSchema = z.object({
  phrase: z.string().describe('A short, poetic phrase for the transition.'),
});
export type GenerateTransitionOutput = z.infer<typeof GenerateTransitionOutputSchema>;
