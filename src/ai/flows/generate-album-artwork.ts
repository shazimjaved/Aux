'use server';

/**
 * @fileOverview AI-powered album artwork generator.
 *
 * - generateAlbumArtwork - A function that generates album artwork based on title, artist, and genre.
 */

import {ai} from '@/ai/genkit';
import { GenerateAlbumArtworkInput, GenerateAlbumArtworkInputSchema, GenerateAlbumArtworkOutput, GenerateAlbumArtworkOutputSchema } from '@/ai/schemas/artwork';


export async function generateAlbumArtwork(
  input: GenerateAlbumArtworkInput
): Promise<GenerateAlbumArtworkOutput> {
  return generateAlbumArtworkFlow(input);
}

const generateAlbumArtworkFlow = ai.defineFlow(
  {
    name: 'generateAlbumArtworkFlow',
    inputSchema: GenerateAlbumArtworkInputSchema,
    outputSchema: GenerateAlbumArtworkOutputSchema,
  },
  async input => {
    let prompt = `You are an expert art director for a major record label. Create an industry-standard, award-winning album cover for an album with the following details:
- Title: "${input.title}"
- Artist: ${input.artist}
- Genre: ${input.genre}.
`;

    if (input.lyrics) {
        prompt += `The artwork should be inspired by these lyrics: "${input.lyrics}"\n`;
    }
    if (input.style) prompt += `- Artistic Style: ${input.style}.\n`;
    if (input.mood) prompt += `- Mood: ${input.mood}.\n`;
    if (input.colorPalette) prompt += `- Color Palette: ${input.colorPalette}.\n`;
    if (input.negativePrompt) prompt += `- Important: Do NOT include these elements: ${input.negativePrompt}.\n`;

    prompt += `The final image should be a visually stunning, high-quality piece of art suitable for a commercially successful album.`;


    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });
    return {artworkDataUri: media!.url!};
  }
);
