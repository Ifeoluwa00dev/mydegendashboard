import React, { useState } from 'react';
import useDegenData from '../hooks/useDegenData';
import useDegenFetcher from '../hooks/useDegenFetcher';

import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import Tabs from '../components/Tabs';
import Loading from '../components/Loading';
import ErrorAlert from '../components/ErrorAlert';
import Footer from '../components/Footer';
import TokenCard from '../components/TokenCard';
import DexPairCard from '../components/DexPairCard';
import TokenModal from '../components/TokenModal';

export default function DegenDashboard() {
  const [activeTab, setActiveTab] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedToken, setSelectedToken] = useState(null);
  const [displayLimit, setDisplayLimit] = useState(20);

  // Formatting helpers
  const { formatNumber, formatPrice } = useDegenData();

  // Data fetching hook
  const { trendingTokens, dexPairs, isLoading, error, fetchAllData } = useDegenFetcher(activeTab, displayLimit);

  // Filtered results
  const filteredTokens = trendingTokens.filter(token =>
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPairs = dexPairs.filter(pair =>
    pair.baseToken?.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pair.baseToken?.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white p-6">
      
      {/* Header + Search */}
      <div className="max-w-7xl mx-auto mb-8">
        <Header
          title="Degen Dashboard"
          subtitle="Real-time crypto data from CoinGecko & DexScreener"
          isLoading={isLoading}
          onRefresh={fetchAllData}
        />
        <ErrorAlert message={error} />
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Loading */}
        {isLoading && <Loading />}

        {/* CoinGecko Tokens */}
        {!isLoading && activeTab !== 'dex' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTokens.map(token => (
              <TokenCard
                key={token.id}
                token={token}
                onSelect={() => setSelectedToken(token)}
                formatNumber={formatNumber}
                formatPrice={formatPrice}
              />
            ))}
          </div>
        )}

        {/* Dex Pairs */}
        {!isLoading && activeTab === 'dex' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPairs.map((pair, idx) => (
              <DexPairCard
                key={idx}
                pair={pair}
                formatNumber={formatNumber}
                formatPrice={formatPrice}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && ((activeTab !== 'dex' && filteredTokens.length === 0) ||
                        (activeTab === 'dex' && filteredPairs.length === 0)) && (
          <div className="text-center py-12 text-gray-400">
            No data found. Try refreshing or adjusting your search.
          </div>
        )}

        {/* Selected Token Modal */}
        {selectedToken && (
          <TokenModal
            token={selectedToken}
            onClose={() => setSelectedToken(null)}
            formatNumber={formatNumber}
            formatPrice={formatPrice}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}
