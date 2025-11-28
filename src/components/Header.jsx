import { RefreshCw } from 'lucide-react';

export default function Header({ title, subtitle, isLoading, onRefresh }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{title}</h1>
        <p className="text-gray-400 mt-1">{subtitle}</p>
      </div>
      <button 
        onClick={onRefresh}
        disabled={isLoading}
        className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
      >
        <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        Refresh
      </button>
    </div>
  );
}
