import {z} from 'zod';

/**
 * @fileOverview Schemas for generating song metadata (description and tags) using AI.
 *
 * - GenerateSongMetadataInputSchema - The Zod schema for the input of the metadata generation flow.
 * - GenerateSongMetadataInput - The TypeScript type for the input.
 * - GenerateSongMetadataOutputSchema - The Zod schema for the output of the metadata generation flow.
 * - GenerateSongMetadataOutput - The TypeScript type for the output.
 */

export const GenerateSongMetadataInputSchema = z.object({
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
  genre: z.string().describe('The genre of the song.'),
});
export type GenerateSongMetadataInput = z.infer<typeof GenerateSongMetadataInputSchema>;

export const GenerateSongMetadataOutputSchema = z.object({
  description: z.string().describe('A compelling description of the song.'),
  tags: z.array(z.string()).describe('Relevant tags for the song.'),
});
export type GenerateSongMetadataOutput = z.infer<typeof GenerateSongMetadataOutputSchema>;
