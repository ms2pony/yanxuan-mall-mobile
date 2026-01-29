import React, { useState, useEffect } from 'react';
import { Search, Menu, MessageSquare } from 'lucide-react';

const HOT_KEYWORDS = [
  { text: '搜索商品', color: 'text-gray-400' },
  { text: 'Pro 6 耳机', color: 'text-[#E1251B]' },
  { text: '夏季纯棉T恤', color: 'text-gray-400' },
  { text: '小龙虾 99元3斤', color: 'text-[#E1251B]' },
];

export const TopNav: React.FC = () => {
  const [currentKeywordIndex, setCurrentKeywordIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (isFocused) return;
    const timer = setInterval(() => {
      setCurrentKeywordIndex((prev) => (prev + 1) % HOT_KEYWORDS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isFocused]);

  const currentKeyword = HOT_KEYWORDS[currentKeywordIndex];

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm px-4 h-12 flex items-center justify-between">
      {/* 搜索框 */}
      <div className="flex-1 flex items-center bg-gray-100 rounded-full px-3 py-1.5 mr-4 relative overflow-hidden">
        <Search className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0 z-10" />
        
        {/* Custom Placeholder */}
        {!inputValue && (
          <div 
            className={`absolute left-9 top-0 bottom-0 flex items-center text-sm pointer-events-none transition-opacity duration-300 ${currentKeyword.color}`}
          >
            <span className="truncate">{currentKeyword.text}</span>
          </div>
        )}

        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="bg-transparent border-none outline-none text-sm text-gray-700 w-full z-20 relative"
        />
      </div>

      {/* 右侧图标 */}
      <div className="flex items-center space-x-4 flex-shrink-0">
        <button className="text-gray-600 hover:text-[#E1251B]">
          <Menu className="w-5 h-5" />
        </button>
        <button className="text-gray-600 hover:text-[#E1251B]">
          <MessageSquare className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
