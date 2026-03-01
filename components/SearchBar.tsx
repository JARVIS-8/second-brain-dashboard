import React from 'react';
import { Search, Command } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  const showHint = Boolean(value);

  return (
    <div className="relative max-w-2xl mx-auto">
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl blur-lg opacity-20"></div>
      <div className="relative glass rounded-2xl shadow-2xl">
        <div className="flex items-center px-6 py-4">
          <Search className="w-6 h-6 text-gray-400 mr-4" />
          <input
            id="search-input"
            type="text"
            placeholder="搜索你的记忆…（Cmd+K 快速聚焦）"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 bg-transparent text-lg outline-none text-gray-700 placeholder-gray-400"
          />
          <div className="flex items-center gap-2 ml-4 px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-500">
            <Command className="w-4 h-4" />
            <span>K</span>
          </div>
        </div>
        {showHint && (
          <div className="px-6 pb-3 text-xs text-gray-400">
            正在为你筛选记忆…
          </div>
        )}
      </div>
    </div>
  );
};

