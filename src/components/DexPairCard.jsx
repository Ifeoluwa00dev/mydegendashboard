import { DollarSign, Activity, Droplet, Users, ExternalLink } from 'lucide-react';
import { formatNumber, formatPrice } from '../utils/formatters';

export default function DexPairCard({ pair }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 hover:border-purple-500 transition-all">
      {/* Pair Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl font-bold">{pair.baseToken?.symbol}</h3>
            <span className="text-gray-400 text-sm">/ {pair.quoteToken?.symbol}</span>
          </div>
          <p className="text-gray-400 text-sm">{pair.baseToken?.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs bg-purple-600 px-2 py-1 rounded">{pair.dexId}</span>
            <span className="text-xs bg-gray-700 px-2 py-1 rounded">{pair.chainId}</span>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-xl font-bold ${parseFloat(pair.priceChange?.h24) > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {pair.priceChange?.h24 > 0 ? '+' : ''}{parseFloat(pair.priceChange?.h24 || 0).toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Price */}
      <div className="mb-4">
        <div className="text-3xl font-bold">${formatPrice(parseFloat(pair.priceUsd))}</div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Droplet className="w-3 h-3" />
            Liquidity
          </div>
          <div className="font-semibold">{formatNumber(pair.liquidity?.usd || 0)}</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Activity className="w-3 h-3" />
            24h Volume
          </div>
          <div className="font-semibold">{formatNumber(pair.volume?.h24 || 0)}</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <DollarSign className="w-3 h-3" />
            FDV
          </div>
          <div className="font-semibold">{formatNumber(pair.fdv || 0)}</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
            <Users className="w-3 h-3" />
            Txns 24h
          </div>
          <div className="font-semibold">{(pair.txns?.h24?.buys + pair.txns?.h24?.sells) || 0}</div>
        </div>
      </div>

      {/* View on DexScreener */}
      <a
        href={pair.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors text-sm"
      >
        View on DexScreener
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}
