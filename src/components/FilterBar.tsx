import React from 'react';
import { FilterTag } from './FilterTag';
import { ChevronDown } from 'lucide-react';

export const FilterBar: React.FC = () => {
  return (
    <div className="fixed top-12 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-sm">
      {/* Primary Filter Tabs (Mock) */}
      <div className="flex items-center justify-between px-4 h-10 border-b border-gray-50 text-sm text-gray-600">
        <span className="font-medium text-[#E1251B]">综合</span>
        <span>价格</span>
        <span>销量</span>
        <div className="flex items-center gap-1">
          <span>筛选</span>
          <ChevronDown className="w-3 h-3" />
        </div>
      </div>

      {/* Selected Filters Area - Where our component lives */}
      <div className="flex items-center px-3 py-2 gap-2 overflow-x-auto no-scrollbar">
        <FilterTag label="土建建材" />
        {/* Added another one for demo */}
        {/* <FilterTag label="品牌: 严选" /> */}
      </div>
    </div>
  );
};
