'use server';

/**
 * @fileOverview A flow for generating a poetic transition phrase for page navigation.
 */

import {ai} from '@/ai/genkit';
import { GenerateTransitionInput, GenerateTransitionInputSchema, GenerateTransitionOutput, GenerateTransitionOutputSchema } from '@/ai/schemas/transition';

export async function generateTransition(input: GenerateTransitionInput): Promise<GenerateTransitionOutput> {
  return generateTransitionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTransitionPrompt',
  input: {schema: GenerateTransitionInputSchema},
  output: {schema: GenerateTransitionOutputSchema},
  prompt: `You are an AI that creates short, poetic, and thematic transition phrases for a futuristic music trading platform called AUDEX.
  
  The user is navigating to a new page. Based on the page's path, generate a 3-5 word phrase that captures the essence of that page's purpose.
  The tone should be sleek, mysterious, and inspiring. Do not use quotes.
  
  Page Path: {{{path}}}
  
  Some examples:
  - Path: /marketplace -> "Where sound finds value."
  - Path: /asset/solar-flare -> "Entering the solar flare."
  - Path: /list-music -> "Share your frequency."
  - Path: /album-artwork-maker -> "Visualize your sound."

  Now, generate a phrase for the given path.
  `,
});

const generateTransitionFlow = ai.defineFlow(
  {
    name: 'generateTransitionFlow',
    inputSchema: GenerateTransitionInputSchema,
    outputSchema: GenerateTransitionOutputSchema,
  },
  async input => {
    // For asset pages, we can make the prompt more specific
    let dynamicInput = input;
    const assetMatch = input.path.match(/^\/asset\/(.*)/);
    if (assetMatch && assetMatch[1]) {
        const assetName = assetMatch[1].replace(/-/g, ' ');
        dynamicInput = { ...input, path: `/asset page for "${assetName}"` };
    }

    const {output} = await prompt(dynamicInput);
    return output!;
  }
);
