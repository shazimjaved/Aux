import {z} from 'zod';

/**
 * @fileOverview Schemas for AI-powered market sentiment analysis.
 */

export const GetMarketSentimentInputSchema = z.object({
  title: z.string().describe('The title of the song.'),
  artist: z.string().describe('The artist of the song.'),
});
export type GetMarketSentimentInput = z.infer<typeof GetMarketSentimentInputSchema>;

export const GetMarketSentimentOutputSchema = z.object({
  hypeScore: z.number().min(0).max(100).describe('The hype score from 0 to 100.'),
  sentiment: z.string().describe('A one-word sentiment (e.g., Bullish, Bearish, Stable).'),
  analysis: z.string().describe('A 2-3 sentence analysis of the market sentiment.'),
});
export type GetMarketSentimentOutput = z.infer<typeof GetMarketSentimentOutputSchema>;
