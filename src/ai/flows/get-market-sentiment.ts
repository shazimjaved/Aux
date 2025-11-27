'use server';

/**
 * @fileOverview A flow for analyzing the market sentiment of a music asset.
 *
 * - getMarketSentiment - A function that returns a hype score and analysis.
 */

import {ai} from '@/ai/genkit';
import { GetMarketSentimentInput, GetMarketSentimentInputSchema, GetMarketSentimentOutput, GetMarketSentimentOutputSchema } from '@/ai/schemas/sentiment';

export async function getMarketSentiment(input: GetMarketSentimentInput): Promise<GetMarketSentimentOutput> {
  return getMarketSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getMarketSentimentPrompt',
  input: {schema: GetMarketSentimentInputSchema},
  output: {schema: GetMarketSentimentOutputSchema},
  prompt: `You are a savvy music industry market analyst for a platform called AUDEX, where songs are traded like stocks.
  
  Your task is to analyze the potential market sentiment for a given song based on its artist and title.
  
  Consider factors like (simulated) social media buzz, potential for playlist placements, artist's recent performance, and overall genre trends.
  
  Generate a "Hype Score" from 0 to 100, where 100 is "stratospheric hype" and 0 is "total obscurity."
  Also, provide a short, insightful "Analysis" (2-3 sentences) explaining your reasoning.
  Finally, provide a one-word "Sentiment" (e.g., Bullish, Bearish, Stable, Volatile, breakout potential).
  
  The analysis should be sharp, concise, and sound like an expert financial analyst who specializes in cultural assets.
  
  Asset Details:
  - Title: {{{title}}}
  - Artist: {{{artist}}}
  `,
});

const getMarketSentimentFlow = ai.defineFlow(
  {
    name: 'getMarketSentimentFlow',
    inputSchema: GetMarketSentimentInputSchema,
    outputSchema: GetMarketSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
