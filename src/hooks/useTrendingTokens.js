import { useState, useEffect } from 'react';

// Mock data for now
const mockTokens = [
    { id: 1, symbol: 'PEPE', name: 'Pepe', price: 0.00000123, change24h: 45.2, volume24h: 12500000, socialVolume: 8940, socialScore: 87, sentiment: 'bullish', marketCap: 520000000, holders: 125000 }, { id: 2, symbol: 'WIF', name: 'Dogwifhat', price: 2.34, change24h: -12.5, volume24h: 8900000, socialVolume: 6720, socialScore: 79, sentiment: 'bearish', marketCap: 340000000, holders: 89000 }, { id: 3, symbol: 'BONK', name: 'Bonk', price: 0.000024, change24h: 23.8, volume24h: 15200000, socialVolume: 12450, socialScore: 92, sentiment: 'bullish', marketCap: 780000000, holders: 245000 }, { id: 4, symbol: 'FLOKI', name: 'Floki Inu', price: 0.000156, change24h: 8.4, volume24h: 6700000, socialVolume: 4320, socialScore: 71, sentiment: 'neutral', marketCap: 450000000, holders: 67000 }
];

export default function useTrendingTokens() {
  const [trendingTokens, setTrendingTokens] = useState(mockTokens);
  const [isLoading, setIsLoading] = useState(false);

  const refreshTokens = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return { trendingTokens, isLoading, refreshTokens };
}
