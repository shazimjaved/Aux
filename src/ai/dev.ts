
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-song-metadata.ts';
import '@/ai/flows/generate-album-artwork.ts';
import '@/ai/flows/get-market-sentiment.ts';
import '@/ai/flows/generate-transition.ts';
import '@/ai/flows/generate-soundscape.ts';
