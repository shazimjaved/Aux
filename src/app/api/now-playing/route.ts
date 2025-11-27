
import { NextResponse } from 'next/server';
import { mockAssets } from '@/lib/data';
import type { AudexAsset } from '@/lib/types';

// ND Radio Radiolize Now Playing API
const RADIO_API_URL = 'https://s123.radiolize.com/api/nowplaying/13';
const API_KEY = process.env.RADIOLIZE_API_KEY;

// In-memory cache to avoid hitting the radio API on every single request
let cachedData: any = null;
let lastFetch = 0;

const defaultAsset: AudexAsset = {
    id: 'live-stream',
    slug: 'live-stream',
    title: "ND Radio Live",
    artist: "Now Broadcasting",
    genre: 'Stream',
    description: 'The official 24/7 indie music stream of AUDEX.',
    tags: [],
    imageUrl: 'https://i.ibb.co/4wvZ1Mz/ND-Radio-transparent.png',
    imageHint: 'radio logo',
    marketData: {
        price: 0,
        change24h: 0,
        volume24h: 0,
        marketCap: 0,
        isRegistered: false,
        auxScore: undefined
    },
};

const defaultResponse = {
    song: defaultAsset,
    live: {
        listeners: 0,
    }
};

export async function GET() {
  const now = Date.now();
  
  if (!API_KEY) {
    console.error('[API/NOW-PLAYING] RADIOLIZE_API_KEY is not set. Serving default asset.');
    return NextResponse.json(defaultResponse);
  }

  // Attempt to fetch new data if cache is older than 10 seconds
  if (now - lastFetch > 10000) {
    try {
      // --- Step 1: Fetch data from the Radio Provider API ---
      const response = await fetch(RADIO_API_URL, {
          next: { revalidate: 10 },
          headers: {
            // Add the API Key to the request headers
            'X-API-Key': API_KEY
          }
      });
      
      if (!response.ok) {
          throw new Error(`Failed to fetch from radio API: ${response.statusText}`);
      }
      
      const radioData = await response.json();
      
      // --- Step 2: Find the matching song in our mock data ---
      const nowPlayingSong = radioData?.now_playing?.song;
      
      let audexAsset: AudexAsset;

      if (nowPlayingSong && nowPlayingSong.title) {
        const nowPlayingSongTitle = nowPlayingSong.title;
        const nowPlayingArtist = nowPlayingSong.artist;

        const foundAsset = mockAssets.find(
          (asset) => asset.title.toLowerCase() === nowPlayingSongTitle.toLowerCase() &&
                     asset.artist.toLowerCase() === nowPlayingArtist.toLowerCase()
        );

        if (foundAsset) {
            audexAsset = foundAsset;
        } else {
            // Song is playing but not in our DB
            audexAsset = {
                id: 'unregistered-track',
                slug: 'unregistered-track',
                title: nowPlayingSongTitle,
                artist: nowPlayingArtist,
                genre: radioData?.now_playing?.song?.genre || 'Unknown',
                description: 'This track is currently playing on ND Radio but has not been listed on AUDEX yet.',
                tags: [],
                imageUrl: radioData?.now_playing?.song?.art || 'https://picsum.photos/seed/placeholder/600/600',
                imageHint: 'abstract music',
                marketData: {
                    price: 0,
                    change24h: 0,
                    volume24h: 0,
                    marketCap: 0,
                    isRegistered: false,
                    auxScore: undefined
                },
            };
        }
      } else {
        // Fallback for when no song data is available (e.g., jingle)
        audexAsset = defaultAsset;
      }


      // --- Step 3: Combine data and return ---
      const responsePayload = {
        song: audexAsset,
        live: {
          listeners: radioData?.listeners?.current || 0,
        }
      };
      
      // Update cache
      cachedData = responsePayload;
      lastFetch = now;

      return NextResponse.json(responsePayload);

    } catch (error) {
      console.error('[API/NOW-PLAYING] Fetch Error:', error);
      // If fetch fails, serve stale data if we have it
      if (cachedData) {
        console.log('[API/NOW-PLAYING] Serving stale data due to fetch error.');
        return NextResponse.json(cachedData);
      }
      // If there's no cached data at all, return the default response to prevent crash
      console.log('[API/NOW-PLAYING] Serving default asset due to error and no cache.');
      return NextResponse.json(defaultResponse);
    }
  }

  // If cache is still fresh, serve it directly
  // Ensure we don't return null if the first fetch failed
  return NextResponse.json(cachedData || defaultResponse);
}
