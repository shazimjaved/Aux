
import { NextResponse } from 'next/server';
import { mockAssets } from '@/lib/data';
import type { AudexAsset } from '@/lib/types';

// This is a simplified version for demonstration.
// In a real production environment, you might want to fetch this from Firestore.
const getTickerData = () => {
    return mockAssets
        .filter(asset => asset.marketData.isRegistered)
        .map(asset => ({
            title: asset.title,
            artist: asset.artist,
            price: asset.marketData.price,
            change24h: asset.marketData.change24h,
        }));
};

export async function GET() {
  try {
    const tickerData = getTickerData();
    
    // Important for embeddable widgets: Allow cross-origin requests.
    const headers = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    return NextResponse.json(tickerData, { headers });

  } catch (error) {
    console.error('[API/TICKER] Fetch Error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// Handle OPTIONS requests for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
