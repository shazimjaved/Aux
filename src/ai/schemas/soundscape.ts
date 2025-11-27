
import {z} from 'zod';

/**
 * @fileOverview Schemas for generating audio-reactive soundscape parameters.
 */

export const GenerateSoundscapeInputSchema = z.object({
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
  genre: z.string().describe('The genre of the song.'),
  description: z.string().describe('The description of the song.'),
});
export type GenerateSoundscapeInput = z.infer<typeof GenerateSoundscapeInputSchema>;

export const GenerateSoundscapeOutputSchema = z.object({
  backgroundColor: z.array(z.number()).length(3).describe('An RGB array for the background color, e.g., [10, 20, 30].'),
  particleColor: z.array(z.number()).length(3).describe('An RGB array for the particle color, e.g., [255, 0, 150].'),
  sensitivity: z.number().describe('A float representing the visualizer\'s sensitivity to audio, typically between 0.8 and 2.5.'),
});
export type GenerateSoundscapeOutput = z.infer<typeof GenerateSoundscapeOutputSchema>;
