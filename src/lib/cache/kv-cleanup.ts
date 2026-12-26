// Her deploy, hazır sayfaları KV'ye süresiz yazar (yaklaşık 40 MB). Bu temizlik günde bir kez çalışır ve
// yalnızca CANLI OLMAYAN sürümlerin süresiz kayıtlarını siler. Süreli kayıtlar (kv-ttl-cache.ts) zaten kendiliğinden silinir.

type ListedKey = { name: string; expiration?: number };
export type CleanupKV = {
  list(options: { prefix: string; cursor?: string }): Promise<{ keys: ListedKey[]; list_complete: boolean; cursor?: string }>;
  delete(key: string): Promise<void>;
};

const PREFIX = "incremental-cache/";
// Cloudflare bir çalışmada en fazla 1000 KV işlemine izin verir; aynı görevdeki fiyat alarmlarına da pay kalsın
const MAX_DELETES = 500; // kalanlar ertesi gün silinir
const MAX_PAGES = 200; // sayfa başına 1000 anahtar
const PARALLEL = 6;

export async function cleanOldBuilds(kv: CleanupKV, liveBuildId: string): Promise<number> {
  // Canlı sürüm kesin bilinmiyorsa hiçbir şey silme
  if (!/^[\w-]{8,}$/.test(liveBuildId)) throw new Error("Canlı sürüm kimliği okunamadı, temizlik atlandı");

  const livePrefix = `${PREFIX}${liveBuildId}/`;
  const stale: string[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < MAX_PAGES && stale.length < MAX_DELETES; page++) {
    const res = await kv.list({ prefix: PREFIX, cursor });
    for (const k of res.keys) {
      if (!k.expiration && !k.name.startsWith(livePrefix) && stale.length < MAX_DELETES) stale.push(k.name);
    }
    if (res.list_complete) break;
    cursor = res.cursor;
  }
  for (let i = 0; i < stale.length; i += PARALLEL) {
    await Promise.all(stale.slice(i, i + PARALLEL).map((name) => kv.delete(name)));
  }
  return stale.length;
}
