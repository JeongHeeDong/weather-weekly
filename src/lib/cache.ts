interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const TTL = 10 * 60 * 1000; // 10분
const STALE_TTL = 6 * 60 * 60 * 1000; // 6시간: 외부 API 장애 때 대신 쓸 수 있는 한도

function read<T>(key: string, maxAge: number): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;
  const age = Date.now() - entry.timestamp;
  if (age > STALE_TTL) {
    cache.delete(key);
    return null;
  }
  return age > maxAge ? null : entry.data;
}

export function getCached<T>(key: string): T | null {
  return read<T>(key, TTL);
}

/** 10분이 지났더라도 6시간 이내면 돌려준다. 외부 API 호출이 실패했을 때만 쓴다. */
export function getStale<T>(key: string): T | null {
  return read<T>(key, STALE_TTL);
}

export function setCached<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() });
}
