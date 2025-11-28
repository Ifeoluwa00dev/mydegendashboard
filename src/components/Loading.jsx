import { RefreshCw } from 'lucide-react';

export default function Loading() {
  return (
    <div className="text-center py-12">
      <RefreshCw className="w-12 h-12 animate-spin text-purple-400 mx-auto mb-4" />
      <p className="text-gray-400">Loading data...</p>
    </div>
  );
}
