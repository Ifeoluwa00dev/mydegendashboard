import { ExternalLink } from 'lucide-react';
import { formatNumber, formatPrice } from '../utils/formatters';

export default function TokenModal({ token, onClose }) {
  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 border border-gray-700 rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            {token.thumb && <img src={token.thumb} alt={token.symbol} className="w-16 h-16 rounded-full" />}
            <div>
              <h2 className="text-3xl font-bold">{token.symbol}</h2>
              <p className="text-gray-400">{token.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">✕</button>
        </div>
        
        <div className="space-y-4">
          <div className="text-4xl font-bold">${formatPrice(token.price)}</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">24h Change</div>
              <div className={`text-2xl font-bold ${token.change24h > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {token.change24h > 0 ? '+' : ''}{token.change24h.toFixed(2)}%
              </div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-4">
              <div className="text-gray-400 text-sm mb-1">Market Cap Rank</div>
              <div className="text-2xl font-bold text-purple-400">#{token.rank}</div>
            </div>
          </div>
          
          <div className="bg-gray-900/50 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-2">Market Data</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Market Cap:</span>
                <span className="font-semibold">{formatNumber(token.marketCap)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">24h Volume:</span>
                <span className="font-semibold">{formatNumber(token.volume24h)}</span>
              </div>
            </div>
          </div>

          <a
            href={`https://www.coingecko.com/en/coins/${token.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded-lg transition-colors"
          >
            View on CoinGecko
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
