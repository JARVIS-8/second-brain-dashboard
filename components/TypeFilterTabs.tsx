import React from 'react';
import { Sparkles, Brain, MessageSquare, FileText } from 'lucide-react';

interface TypeFilterTabsProps {
  activeType: string;
  onTypeChange: (type: string) => void;
}

const TYPE_OPTIONS = [
  { id: 'all', label: '全部', icon: Sparkles },
  { id: 'memory', label: '记忆', icon: Brain },
  { id: 'conversation', label: '对话', icon: MessageSquare },
  { id: 'note', label: '笔记', icon: FileText },
];

export const TypeFilterTabs: React.FC<TypeFilterTabsProps> = ({
  activeType,
  onTypeChange,
}) => {
  return (
    <div className="flex justify-center gap-3 mt-8">
      {TYPE_OPTIONS.map((type) => {
        const Icon = type.icon;
        const isActive = activeType === type.id;

        return (
          <button
            key={type.id}
            type="button"
            onClick={() => onTypeChange(type.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
              isActive
                ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-105'
                : 'glass text-gray-600 hover:bg-white/80'
            }`}
          >
            <Icon className="w-4 h-4" />
            {type.label}
          </button>
        );
      })}
    </div>
  );
};

