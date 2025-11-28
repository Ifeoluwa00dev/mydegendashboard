import { DollarSign, Activity } from 'lucide-react';
import { formatNumber, formatPrice } from '../utils/formatters';

export default function TokenCard({ token, onSelect }) {
  return (
    <div
      onClick={onSelect}
      className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-purple-500 transition-all cursor-pointer hover:shadow-lg hover:shadow-purple-500/20"
    >
      {/* Token Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {token.thumb && <img src={token.thumb} alt={token.symbol} className="w-12 h-12 rounded-full" />}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-2xl font-bold">{token.symbol}</h3>
              <span className="text-gray-400 text-sm">#{token.rank}</span>
            </div>
            <p className="text-gray-400 text-sm">{token.name}</p>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold ${token.change24h > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {token.change24h > 0 ? '+' : ''}{token.change24h.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="text-3xl font-bold">${formatPrice(token.price)}</div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <DollarSign className="w-3 h-3" />
            Market Cap
          </div>
          <div className="font-semibold">{formatNumber(token.marketCap)}</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Activity className="w-3 h-3" />
            24h Volume
          </div>
          <div className="font-semibold">{formatNumber(token.volume24h)}</div>
        </div>
      </div>
    </div>
  );
}
