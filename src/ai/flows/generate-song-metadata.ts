'use server';

/**
 * @fileOverview A flow for generating song metadata (description and tags) using AI.
 *
 * - generateSongMetadata - A function that generates song metadata.
 */

import {ai} from '@/ai/genkit';
import { GenerateSongMetadataInput, GenerateSongMetadataInputSchema, GenerateSongMetadataOutput, GenerateSongMetadataOutputSchema } from '@/ai/schemas/metadata';

export async function generateSongMetadata(input: GenerateSongMetadataInput): Promise<GenerateSongMetadataOutput> {
  return generateSongMetadataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSongMetadataPrompt',
  input: {schema: GenerateSongMetadataInputSchema},
  output: {schema: GenerateSongMetadataOutputSchema},
  prompt: `You are an AI assistant specializing in generating compelling song metadata for music artists.

  Given the following information about a song, generate a short, engaging description and a list of relevant tags.

  Title: {{{title}}}
  Artist: {{{artist}}}
  Genre: {{{genre}}}

  Description:
  Tags:`, // The assistant will complete these using the fields provided
});

const generateSongMetadataFlow = ai.defineFlow(
  {
    name: 'generateSongMetadataFlow',
    inputSchema: GenerateSongMetadataInputSchema,
    outputSchema: GenerateSongMetadataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
