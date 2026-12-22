import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";
import kvTtlCache from "./src/lib/cache/kv-ttl-cache";

// Sayfa önbelleği (ISR / revalidateTag) Cloudflare KV'de tutulur — ücretsiz planda çalışır.
// Kayıtlar süreli yazılır (kv-ttl-cache.ts), böylece eski sürümlerin önbelleği birikmez.
// Süresi dolan sayfaların yenilenmesi (revalidate) memoryQueue ile yapılır: worker kendine
// WORKER_SELF_REFERENCE servis bağlantısıyla istek atar. Kuyruk olmadan ISR sayfaları
// ("Failed to revalidate stale page") hiç yenilenmez ve fiyatlar yalnızca deploy'da güncellenir.
export default defineCloudflareConfig({
  incrementalCache: kvTtlCache,
  queue: memoryQueue,
});
