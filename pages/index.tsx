import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  Tag, 
  MessageSquare, 
  FileText, 
  Brain, 
  Sparkles,
  Zap,
  Plus,
  Command
} from 'lucide-react';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import Fuse from 'fuse.js';

interface Memory {
  id: string;
  content: string;
  type: 'memory' | 'conversation' | 'note';
  timestamp: string;
  source: string;
}

// 当前为空，等待从 OpenClaw Memory API 获取真实数据
const sampleMemories: Memory[] = [];

export default function SecondBrainDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [memories, setMemories] = useState<Memory[]>(sampleMemories);
  const [isCmdKOpen, setIsCmdKOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fuse.js 模糊搜索配置
  const fuse = useMemo(() => {
    return new Fuse(memories, {
      keys: ['content', 'source'],
      threshold: 0.3,
    });
  }, [memories]);

  // 搜索过滤
  const filteredMemories = useMemo(() => {
    let result = memories;
    
    if (searchQuery) {
      result = fuse.search(searchQuery).map(r => r.item);
    }
    
    if (selectedType !== 'all') {
      result = result.filter(m => m.type === selectedType);
    }
    
    return result.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [searchQuery, selectedType, memories, fuse]);

  // Cmd+K 快捷键
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('search-input')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'memory': return <Brain className="w-5 h-5" />;
      case 'conversation': return <MessageSquare className="w-5 h-5" />;
      case 'note': return <FileText className="w-5 h-5" />;
      default: return <Tag className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      memory: '记忆',
      conversation: '对话',
      note: '笔记'
    };
    return labels[type] || type;
  };

  const getTypeGradient = (type: string) => {
    switch (type) {
      case 'memory': return 'from-violet-500 to-purple-600';
      case 'conversation': return 'from-pink-500 to-rose-500';
      case 'note': return 'from-cyan-500 to-blue-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* 背景装饰 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }}></div>
        </div>

        {/* Header */}
        <header className="relative z-10">
          <div className="max-w-5xl mx-auto px-6 py-12">
            {/* Logo & Title */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl blur-lg opacity-50 animate-pulse-slow"></div>
                <div className="relative bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl p-4">
                  <Brain className="w-10 h-10 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold gradient-text">Second Brain</h1>
                <p className="text-gray-500 mt-1">你的外脑，随时记录，随时回顾</p>
              </div>
            </div>

            {/* 统计卡片 */}
            <div className="flex justify-center gap-4 mb-8">
              <div className="glass rounded-2xl px-6 py-3 flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-violet-500" />
                <span className="text-gray-600">共 <span className="font-bold text-violet-600 text-xl">{memories.length}</span> 条记忆</span>
              </div>
              <div className="glass rounded-2xl px-6 py-3 flex items-center gap-3">
                <Zap className="w-5 h-5 text-amber-500" />
                <span className="text-gray-600"><span className="font-bold text-amber-600">AI</span> 驱动搜索</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl blur-lg opacity-20"></div>
              <div className="relative glass rounded-2xl shadow-2xl">
                <div className="flex items-center px-6 py-4">
                  <Search className="w-6 h-6 text-gray-400 mr-4" />
                  <input
                    id="search-input"
                    type="text"
                    placeholder="搜索你的记忆..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-lg outline-none text-gray-700 placeholder-gray-400"
                  />
                  <div className="flex items-center gap-2 ml-4 px-3 py-1.5 bg-gray-100 rounded-lg text-sm text-gray-500">
                    <Command className="w-4 h-4" />
                    <span>K</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex justify-center gap-3 mt-8">
              {[
                { id: 'all', label: '全部', icon: Sparkles },
                { id: 'memory', label: '记忆', icon: Brain },
                { id: 'conversation', label: '对话', icon: MessageSquare },
                { id: 'note', label: '笔记', icon: FileText }
              ].map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300 ${
                      selectedType === type.id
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
          </div>
        </header>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {filteredMemories.length > 0 ? (
          <div className="space-y-4">
            {filteredMemories.map((memory, index) => (
              <div
                key={memory.id}
                className="memory-card glass rounded-2xl p-6 animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${getTypeGradient(memory.type)} text-white shadow-lg`}>
                    {getTypeIcon(memory.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-lg leading-relaxed mb-3">{memory.content}</p>
                    
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="flex items-center gap-1.5 text-gray-500">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(memory.timestamp), 'yyyy年MM月dd日 HH:mm', { locale: zhCN })}
                      </span>
                      
                      <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
                        {memory.source}
                      </span>
                      
                      <span className={`px-3 py-1 rounded-full text-white font-medium bg-gradient-to-r ${getTypeGradient(memory.type)}`}>
                        {getTypeLabel(memory.type)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-fadeIn">
            <div className="relative inline-block mb-8">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-purple-400 rounded-full blur-2xl opacity-30 animate-pulse-slow"></div>
              <div className="relative empty-state-icon">
                <Brain className="w-24 h-24 text-gray-300" />
                <div className="absolute -top-2 -right-2">
                  <Plus className="w-8 h-8 text-violet-500 bg-white rounded-full p-1 shadow-lg" />
                </div>
              </div>
            </div>
            
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">你的大脑还是空的</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-8 leading-relaxed">
              通过 Telegram、iMessage 或 Discord 发送消息给我，<br />
              我会帮你记住一切重要的事。
            </p>
            
            <div className="flex justify-center gap-4">
              <div className="glass rounded-xl px-4 py-3 text-sm text-gray-600">
                💡 "提醒我读一本书"
              </div>
              <div className="glass rounded-xl px-4 py-3 text-sm text-gray-600">
                🔗 "保存这个链接..."
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8">
        <button className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full blur-lg opacity-50 group-hover:opacity-80 transition-opacity"></div>
          <div className="relative bg-gradient-to-r from-violet-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
        </button>
      </div>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-8 text-center">
        <div className="glass rounded-2xl px-8 py-4 inline-flex items-center gap-6">
          <span className="text-sm text-gray-500">
            💾 已保存 <span className="font-semibold text-violet-600">{memories.length}</span> 条记忆
          </span>
          <span className="w-px h-4 bg-gray-300"></span>
          <span className="text-sm text-gray-500">
            🔄 最后更新: {format(new Date(), 'HH:mm')}
          </span>
        </div>
      </footer>
    </div>
  );
}
