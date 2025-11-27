'use server';

/**
 * @fileOverview An AI flow for generating parameters for an audio-reactive visualizer.
 *
 * - generateSoundscape - A function that returns visual parameters based on song metadata.
 */

import {ai} from '@/ai/genkit';
import { GenerateSoundscapeInput, GenerateSoundscapeInputSchema, GenerateSoundscapeOutput, GenerateSoundscapeOutputSchema } from '@/ai/schemas/soundscape';

export async function generateSoundscape(
  input: GenerateSoundscapeInput
): Promise<GenerateSoundscapeOutput> {
  return generateSoundscapeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSoundscapePrompt',
  input: {schema: GenerateSoundscapeInputSchema},
  output: {schema: GenerateSoundscapeOutputSchema},
  prompt: `You are an AI VJ and generative artist. Your task is to create a set of parameters for a real-time audio visualizer based on the mood and characteristics of a song.

  Analyze the following song details:
  - Title: {{{title}}}
  - Artist: {{{artist}}}
  - Genre: {{{genre}}}
  - Description: {{{description}}}

  Based on this information, determine a set of visual parameters.
  - backgroundColor: An RGB array [r, g, b] for the scene's background. It should be a dark, atmospheric purple or deep blue.
  - particleColor: An RGB array [r, g, b] for the main visual particles. This should be a vibrant, contrasting color like electric green or neon pink.
  - sensitivity: A float between 0.8 and 2.5. Higher values mean the visuals react more strongly to the music. A high-energy song should have high sensitivity. A calm song should have low sensitivity.
  
  Example for a high-energy cyberpunk track:
  {
    "backgroundColor": [26, 5, 38],
    "particleColor": [61, 204, 19],
    "sensitivity": 2.2
  }

  Example for a calm ambient track:
  {
    "backgroundColor": [10, 15, 40],
    "particleColor": [150, 0, 255],
    "sensitivity": 1.1
  }

  Now, generate the parameters for the given song.
  `,
});

const generateSoundscapeFlow = ai.defineFlow(
  {
    name: 'generateSoundscapeFlow',
    inputSchema: GenerateSoundscapeInputSchema,
    outputSchema: GenerateSoundscapeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
