import {z} from 'zod';

/**
 * @fileOverview Schemas for AI-powered album artwork generation.
 *
 * - GenerateAlbumArtworkInputSchema - The Zod schema for the input of the artwork generation flow.
 * - GenerateAlbumArtworkInput - The TypeScript type for the input.
 * - GenerateAlbumArtworkOutputSchema - The Zod schema for the output of the artwork generation flow.
 * - GenerateAlbumArtworkOutput - The TypeScript type for the output.
 */

export const GenerateAlbumArtworkInputSchema = z.object({
  title: z.string().describe('The title of the album.'),
  artist: z.string().describe('The artist of the album.'),
  genre: z.string().describe('The genre of the album.'),
  lyrics: z.string().optional().describe('The lyrics of the song to inspire the artwork.'),
  style: z.string().optional().describe('The artistic style of the artwork (e.g., Photographic, Illustration, Abstract).'),
  mood: z.string().optional().describe('The mood of the artwork (e.g., Dark, Cheerful, Epic).'),
  colorPalette: z.string().optional().describe('The color palette of the artwork (e.g., Warm, Cool, Monochrome).'),
  negativePrompt: z.string().optional().describe('Elements to exclude from the artwork.'),
});
export type GenerateAlbumArtworkInput = z.infer<typeof GenerateAlbumArtworkInputSchema>;

export const GenerateAlbumArtworkOutputSchema = z.object({
  artworkDataUri: z
    .string()
    .describe(
      'A Base64 encoded data URI of the generated album artwork, including MIME type (e.g., data:image/png;base64,...).'
    ),
});
export type GenerateAlbumArtworkOutput = z.infer<typeof GenerateAlbumArtworkOutputSchema>;
