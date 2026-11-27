interface CachedDoc {
  content: string;
  timestamp: number;
}

export interface DocFetchResult {
  content: string;
  source: 'live' | 'cache' | 'fallback';
}

const CACHE_TTL_MS = 30 * 60 * 1000;

export async function fetchDocContent(
  rawUrl: string | undefined,
  fallbackContent: string,
  cacheKey: string
): Promise<DocFetchResult> {
  if (!rawUrl) {
    return { content: fallbackContent, source: 'fallback' };
  }

  const storageKey = `doc_cache_${cacheKey}`;

  try {
    const cachedItem = localStorage.getItem(storageKey);
    if (cachedItem) {
      const parsed: CachedDoc = JSON.parse(cachedItem);
      const isExpired = Date.now() - parsed.timestamp > CACHE_TTL_MS;
      if (!isExpired && parsed.content && parsed.content.trim().length > 0) {
        return { content: parsed.content, source: 'cache' };
      }
    }
  } catch (e) {
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(rawUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      let text = await res.text();
      text = text.replace(/<div align="center">[\s\S]*?<\/div>/gi, '');
      text = text.replace(/<img[^>]*>/gi, '');

      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({ content: text, timestamp: Date.now() })
        );
      } catch (e) {
      }

      return { content: text, source: 'live' };
    }
  } catch (e) {
  }

  return { content: fallbackContent, source: 'fallback' };
}
