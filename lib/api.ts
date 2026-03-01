import { Memory, OpenClawMemory, mapApiMemoryToMemory } from './memory';

const isDev = process.env.NODE_ENV === 'development';

function getBaseUrl() {
  const url = process.env.NEXT_PUBLIC_OPENCLAW_MEMORY_API_URL;
  if (!url) {
    throw new Error('OpenClaw Memory API 未配置：请设置 NEXT_PUBLIC_OPENCLAW_MEMORY_API_URL');
  }
  return url.replace(/\/+$/, '');
}

function getApiKey() {
  return process.env.NEXT_PUBLIC_OPENCLAW_API_KEY || '';
}

export async function fetchMemories(): Promise<Memory[]> {
  const baseUrl = getBaseUrl();
  const apiKey = getApiKey();

  try {
    const response = await fetch(`${baseUrl}/memories`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
    });

    if (!response.ok) {
      const text = await response.text();
      if (isDev) {
        // eslint-disable-next-line no-console
        console.error('OpenClaw Memory API 请求失败', response.status, text);
      }
      throw new Error(`获取记忆失败：${response.status}`);
    }

    const data: unknown = await response.json();

    if (!Array.isArray(data)) {
      if (isDev) {
        // eslint-disable-next-line no-console
        console.error('OpenClaw Memory API 返回格式不正确，应为数组', data);
      }
      throw new Error('获取记忆失败：返回数据格式不正确');
    }

    return (data as OpenClawMemory[]).map(mapApiMemoryToMemory);
  } catch (error) {
    if (isDev) {
      // eslint-disable-next-line no-console
      console.error('获取 OpenClaw 记忆时发生错误', error);
    }
    throw error instanceof Error
      ? error
      : new Error('获取记忆失败，请稍后重试');
  }
}

