import TokenCard from './TokenCard';

export default function TokenGrid({ tokens, onSelect, formatPrice, formatNumber, getSentimentColor }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {tokens.map(token => (
        <TokenCard 
          key={token.id} 
          token={token} 
          onSelect={onSelect} 
          formatPrice={formatPrice} 
          formatNumber={formatNumber} 
          getSentimentColor={getSentimentColor} 
        />
      ))}
    </div>
  );
}
