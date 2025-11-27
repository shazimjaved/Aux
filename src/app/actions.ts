
"use server";

import { generateSongMetadata } from "@/ai/flows/generate-song-metadata";
import { generateAlbumArtwork } from "@/ai/flows/generate-album-artwork";
import { getMarketSentiment } from "@/ai/flows/get-market-sentiment";
import { generateTransition } from "@/ai/flows/generate-transition";
import { generateSoundscape } from "@/ai/flows/generate-soundscape";
import { GenerateSongMetadataInput, GenerateSongMetadataOutput, GenerateSongMetadataInputSchema } from "@/ai/schemas/metadata";
import { GenerateAlbumArtworkInput, GenerateAlbumArtworkOutput, GenerateAlbumArtworkInputSchema } from "@/ai/schemas/artwork";
import { GetMarketSentimentInput, GetMarketSentimentOutput, GetMarketSentimentInputSchema } from "@/ai/schemas/sentiment";
import { GenerateTransitionInput, GenerateTransitionOutput, GenerateTransitionInputSchema } from "@/ai/schemas/transition";
import { GenerateSoundscapeInput, GenerateSoundscapeOutput, GenerateSoundscapeInputSchema } from "@/ai/schemas/soundscape";


export async function getSongMetadata(data: GenerateSongMetadataInput): Promise<{ data?: GenerateSongMetadataOutput; error?: string }> {
  const validated = GenerateSongMetadataInputSchema.safeParse(data);
  if (!validated.success) {
    return { error: "Invalid input." };
  }
  
  try {
    const result = await generateSongMetadata(validated.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate metadata." };
  }
}

export async function getAlbumArtwork(data: GenerateAlbumArtworkInput): Promise<{ data?: GenerateAlbumArtworkOutput; error?: string }> {
    const validated = GenerateAlbumArtworkInputSchema.safeParse(data);
    if (!validated.success) {
      return { error: "Invalid input." };
    }
    
    try {
      const result = await generateAlbumArtwork(validated.data);
      return { data: result };
    } catch (e) {
      console.error(e);
      return { error: "Failed to generate artwork." };
    }
  }

export async function fetchMarketSentiment(data: GetMarketSentimentInput): Promise<{ data?: GetMarketSentimentOutput; error?: string }> {
    const validated = GetMarketSentimentInputSchema.safeParse(data);
    if (!validated.success) {
      return { error: "Invalid input." };
    }
    
    try {
      const result = await getMarketSentiment(validated.data);
      return { data: result };
    } catch (e) {
      console.error(e);
      return { error: "Failed to fetch market sentiment." };
    }
}

export async function fetchTransitionPhrase(data: GenerateTransitionInput): Promise<{ data?: GenerateTransitionOutput; error?: string }> {
  const validated = GenerateTransitionInputSchema.safeParse(data);
  if (!validated.success) {
    return { error: "Invalid input." };
  }
  
  try {
    const result = await generateTransition(validated.data);
    return { data: result };
  } catch (e) {
    // Don't show an error to the user, just fail silently.
    return { error: "Failed to generate transition phrase." };
  }
}

export async function fetchSoundscapeData(data: GenerateSoundscapeInput): Promise<{ data?: GenerateSoundscapeOutput; error?: string }> {
  const validated = GenerateSoundscapeInputSchema.safeParse(data);
  if (!validated.success) {
    return { error: "Invalid input." };
  }
  
  try {
    const result = await generateSoundscape(validated.data);
    return { data: result };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate soundscape data." };
  }
}
