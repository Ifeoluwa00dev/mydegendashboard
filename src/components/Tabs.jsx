export default function Tabs({ activeTab, setActiveTab }) {
    const tabs = [
      { key: 'trending', label: '🔥 Trending' },
      { key: 'gainers', label: '📈 Top Gainers' },
      { key: 'dex', label: '💧 DEX Pairs' },
    ];
  
    return (
      <div className="flex gap-4 mb-6 border-b border-gray-700">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 px-4 font-semibold transition-colors ${
              activeTab === tab.key ? 'border-b-2 border-purple-500 text-purple-400' : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    );
  }
  