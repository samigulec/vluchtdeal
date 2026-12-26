// OpenNext'in KV önbelleği + son kullanma süresi.
// Hazır sürüm KV'ye süresiz yazar: eski derlemelerin ve bir daha aranmayan uçuşların kayıtları hiç silinmez,
// depolama ücreti sürekli büyür. Burada her kayıt süresi dolunca KV tarafından kendiliğinden silinir.
// Süresi dolan kayıt yalnızca "önbellekte yok" demektir; sayfa ya da fiyat bir sonraki istekte yeniden üretilir.
import type { CacheEntryType, CacheValue, IncrementalCache } from "@opennextjs/aws/types/overrides.js";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import kvIncrementalCache, { BINDING_NAME, NAME, PREFIX_ENV_NAME } from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import { computeCacheKey } from "@opennextjs/cloudflare/overrides/internal";

const DAY = 24 * 60 * 60;

/** Saniye. Projedeki en uzun revalidate 24 saat; süreler bunun üzerinde kalmalı. */
export const KV_TTL: Record<CacheEntryType, number> = {
  fetch: 2 * DAY, // uçuş verisi (unstable_cache / fetch)
  cache: 7 * DAY, // hazır sayfalar (ISR)
  composable: 2 * DAY,
};

const kvTtlCache: IncrementalCache = {
  // Ad aynı kalmalı: `opennextjs-cloudflare deploy` hangi önbelleği dolduracağını bu addan anlar
  name: NAME,
  get: (key, cacheType) => kvIncrementalCache.get(key, cacheType),
  delete: (key) => kvIncrementalCache.delete(key),
  async set<T extends CacheEntryType = "cache">(key: string, value: CacheValue<T>, cacheType?: T) {
    const env = getCloudflareContext().env as unknown as Record<string, unknown>;
    const kv = env[BINDING_NAME] as
      | { put(key: string, value: string, options: { expirationTtl: number }): Promise<void> }
      | undefined;
    if (!kv) return;
    const type: CacheEntryType = cacheType ?? "cache";
    try {
      const kvKey = computeCacheKey(key, {
        prefix: env[PREFIX_ENV_NAME] as string | undefined,
        buildId: process.env.OPEN_NEXT_BUILD_ID,
        cacheType: type,
      });
      await kv.put(kvKey, JSON.stringify({ value, lastModified: Date.now() }), { expirationTtl: KV_TTL[type] });
    } catch (e) {
      console.error("KV önbelleğine yazılamadı", e);
    }
  },
};

export default kvTtlCache;
