export type MemoryType = 'memory' | 'conversation' | 'note';

export interface Memory {
  id: string;
  content: string;
  type: MemoryType;
  timestamp: string;
  source: string;
}

// OpenClaw Memory API 原始返回结构（根据实际 API 可再细化）
export interface OpenClawMemory {
  id: string;
  content: string;
  type?: string | null;
  timestamp?: string | null;
  source?: string | null;
  // 允许附加字段
  [key: string]: unknown;
}

export function mapApiMemoryToMemory(apiMemory: OpenClawMemory): Memory {
  const safeType = (apiMemory.type || 'memory').toLowerCase();

  const normalizedType: MemoryType =
    safeType === 'conversation' || safeType === 'note' ? (safeType as MemoryType) : 'memory';

  const timestamp =
    apiMemory.timestamp && !Number.isNaN(new Date(apiMemory.timestamp).getTime())
      ? apiMemory.timestamp
      : new Date().toISOString();

  return {
    id: apiMemory.id,
    content: apiMemory.content || '',
    type: normalizedType,
    timestamp,
    source: apiMemory.source || 'Unknown',
  };
}

