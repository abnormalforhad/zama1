import React, { useState } from 'react';
import { ZAMA_FAQ_DATA } from '../constants';
import { ChevronDown, ChevronUp, Code, Gift, Trophy, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';

const getIcon = (category: string) => {
  switch (category) {
    case 'Grants': return <Gift className="w-5 h-5 text-purple-400" />;
    case 'Bounties': return <Trophy className="w-5 h-5 text-yellow-400" />;
    case 'Technical': return <Code className="w-5 h-5 text-blue-400" />;
    default: return <HelpCircle className="w-5 h-5 text-gray-400" />;
  }
};

const FAQList: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'General', 'Grants', 'Bounties', 'Technical'];

  const filteredData = filter === 'All' 
    ? ZAMA_FAQ_DATA 
    : ZAMA_FAQ_DATA.filter(item => item.category === filter);

  return (
    <div className="max-w-4xl mx-auto w-full">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-mono border transition-all duration-300 ${
              filter === cat
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-gray-400 border-white/10 hover:border-yellow-500/50 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredData.map((item) => (
          <div 
            key={item.id}
            className={`border rounded-xl transition-all duration-300 overflow-hidden ${
              activeId === item.id 
                ? 'bg-white/5 border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.1)]' 
                : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <button
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="opacity-75 group-hover:opacity-100 transition-opacity">
                  {getIcon(item.category)}
                </div>
                <span className={`font-semibold text-lg transition-colors ${
                  activeId === item.id ? 'text-yellow-400' : 'text-gray-200 group-hover:text-white'
                }`}>
                  {item.question}
                </span>
              </div>
              {activeId === item.id ? (
                <ChevronUp className="w-5 h-5 text-yellow-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500 group-hover:text-white" />
              )}
            </button>
            
            <div 
              className={`transition-all duration-300 ease-in-out ${
                activeId === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-6 pb-6 pt-0 ml-11">
                <p className="text-gray-400 leading-relaxed border-l-2 border-white/10 pl-4">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQList;