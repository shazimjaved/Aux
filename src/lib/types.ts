
export interface AudexAsset {
  id: string;
  slug: string;
  title: string;
  artist: string;
  genre: string;
  description: string;
  tags: string[];
  imageUrl: string;
  imageHint: string;
  plays?: number;
  trendingScore?: number;
  marketData: {
    price: number;
    change24h: number;
    volume24h: number;
    marketCap: number;
    isRegistered?: boolean;
    auxScore?: number;
  };
}

export interface Order {
  id: string;
  assetId: string;
  assetTitle: string;
  userId: string;
  type: 'buy' | 'sell';
  price: number;
  quantity: number;
  status: 'open' | 'filled' | 'cancelled';
  orderDate: string; // ISO String
}

export interface TradeHistory {
    id: string;
    price: number;
    amount: number;
    time: string;
    type: 'buy' | 'sell';
}

export interface Transaction {
  id: string;
  assetId: string;
  assetTitle: string;
  sellerId: string;
  buyerId: string;
  quantity: number;
  pricePerUnit: number;
  totalAmount: number;
  fee: number;
  timestamp: string; // ISO 8601 String
}
