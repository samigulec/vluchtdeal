import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// Sayfa önbelleği (ISR / revalidateTag) Cloudflare KV'de tutulur — ücretsiz planda çalışır.
// Süresi dolan sayfaların yenilenmesi (revalidate) memoryQueue ile yapılır: worker kendine
// WORKER_SELF_REFERENCE servis bağlantısıyla istek atar. Kuyruk olmadan ISR sayfaları
// ("Failed to revalidate stale page") hiç yenilenmez ve fiyatlar yalnızca deploy'da güncellenir.
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: memoryQueue,
});
