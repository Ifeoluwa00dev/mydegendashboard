import { useState, useEffect } from 'react';

export default function useDegenFetcher(activeTab) {
  const [trendingTokens, setTrendingTokens] = useState([]);
  const [dexPairs, setDexPairs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCoinGeckoMarket = async (limit = 50) => {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false&price_change_percentage=24h`
      );
      if (!res.ok) throw new Error('CoinGecko Market API error');
      return await res.json();
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  // NEW: Fetch individual coin data for trending coins
  const fetchCoinDetails = async (coinId) => {
    try {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`
      );
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  const fetchCoinGeckoTrending = async () => {
    try {
      const res = await fetch('https://api.coingecko.com/api/v3/search/trending');
      if (!res.ok) throw new Error('CoinGecko API error');
      const data = await res.json();
      
      // Fetch detailed data for each trending coin
      const detailedCoins = await Promise.all(
        data.coins.slice(0, 20).map(async (item) => {
          const coin = item.item;
          const details = await fetchCoinDetails(coin.id);
          
          if (!details) {
            return {
              id: coin.id,
              symbol: coin.symbol.toUpperCase(),
              name: coin.name,
              price: 0,
              change24h: 0,
              volume24h: 0,
              marketCap: 0,
              rank: coin.market_cap_rank || 0,
              thumb: coin.thumb
            };
          }

          return {
            id: coin.id,
            symbol: coin.symbol.toUpperCase(),
            name: coin.name,
            price: details.market_data?.current_price?.usd || 0,
            change24h: details.market_data?.price_change_percentage_24h || 0,
            volume24h: details.market_data?.total_volume?.usd || 0,
            marketCap: details.market_data?.market_cap?.usd || 0,
            rank: details.market_cap_rank || coin.market_cap_rank || 0,
            thumb: coin.thumb
          };
        })
      );

      return detailedCoins.filter(coin => coin.price > 0); // Filter out coins with no data
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const fetchDexScreenerPairs = async () => {
    try {
      const res = await fetch(
        'https://api.dexscreener.com/latest/dex/search?q=ETH'
      );
      if (!res.ok) throw new Error('DexScreener API error');
      const data = await res.json();
      return data.pairs?.slice(0, 30) || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const fetchAllData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (activeTab === 'trending') {
        // Use the new trending function with details
        const trendingWithDetails = await fetchCoinGeckoTrending();
        setTrendingTokens(trendingWithDetails);
        
      } else if (activeTab === 'gainers') {
        const marketData = await fetchCoinGeckoMarket(100);
        const gainers = marketData
          .filter(c => c.price_change_percentage_24h > 0)
          .sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h)
          .slice(0, 20)
          .map(c => ({
            id: c.id,
            symbol: c.symbol.toUpperCase(),
            name: c.name,
            price: c.current_price || 0,
            change24h: c.price_change_percentage_24h || 0,
            volume24h: c.total_volume || 0,
            marketCap: c.market_cap || 0,
            rank: c.market_cap_rank,
            thumb: c.image
          }));
        setTrendingTokens(gainers);
        
      } else if (activeTab === 'dex') {
        const pairs = await fetchDexScreenerPairs();
        setDexPairs(pairs);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [activeTab]);

  return { trendingTokens, dexPairs, isLoading, error, fetchAllData };
}