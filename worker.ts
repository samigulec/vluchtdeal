// Cloudflare giriş noktası: OpenNext'in Next.js işçisi + zamanlanmış görevler (eski Vercel Cron)
// @ts-ignore — derlemede .open-next/worker.js üretilir
import { default as handler } from "./.open-next/worker.js";
import { cleanOldBuilds, type CleanupKV } from "./src/lib/cache/kv-cleanup";

type Env = {
  CRON_SECRET?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  NEXT_INC_CACHE_KV?: CleanupKV;
  ASSETS?: { fetch(input: string): Promise<Response> };
};

// Önbellek temizliği bu görevle birlikte çalışır (günde bir)
const CLEANUP_CRON = "0 5 * * *";

async function cleanCache(env: Env) {
  try {
    if (!env.NEXT_INC_CACHE_KV || !env.ASSETS) return;
    const res = await env.ASSETS.fetch("https://assets.local/BUILD_ID");
    if (!res.ok) throw new Error(`BUILD_ID: ${res.status}`);
    const deleted = await cleanOldBuilds(env.NEXT_INC_CACHE_KV, (await res.text()).trim());
    console.log(`önbellek temizliği: ${deleted} eski kayıt silindi`);
  } catch (e) {
    console.error("önbellek temizliği başarısız", e);
  }
}

const CRON_PATHS: Record<string, string> = {
  "0 5 * * *": "/api/cron/price-alerts",
  "0 6 * * *": "/api/cron/deals",
  "30 16 * * *": "/api/cron/telegram-daily",
};

export default {
  fetch: handler.fetch,

  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext) {
    if (controller.cron === CLEANUP_CRON) ctx.waitUntil(cleanCache(env));
    const path = CRON_PATHS[controller.cron];
    if (!path) return;
    const base = env.NEXT_PUBLIC_SITE_URL || "https://www.vluchtdeal.nl";
    const req = new Request(new URL(path, base), {
      headers: { authorization: `Bearer ${env.CRON_SECRET ?? ""}` },
    });
    ctx.waitUntil(
      handler.fetch(req, env, ctx).then(async (res: Response) => {
        console.log(`cron ${path}: ${res.status}`, (await res.text()).slice(0, 500));
      }),
    );
  },
} satisfies ExportedHandler<Env>;

// @ts-ignore
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
