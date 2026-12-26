#!/usr/bin/env node
// IndexNow bildirici: canlı sitemap.xml'deki tüm öncelikli dillerin (NL + EN + TR) URL'lerini
// Bing, ChatGPT Search, DuckDuckGo ve Yandex'e (api.indexnow.org) toplu POST ile bildirir.
//
// Kullanım:
//   npm run seo:indexnow

const HOST = "www.vluchtdeal.nl";
const BASE = `https://${HOST}`;
const KEY = "vluchtdeal-indexnow-key-2026";
const KEY_LOCATION = `${BASE}/${KEY}.txt`;
const BATCH_SIZE = 10_000;

async function main() {
  // 1. Önce doğrulama dosyasının canlıda erişilebilir olduğunu kontrol et
  const keyCheck = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10_000) });
  const keyText = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyText !== KEY) {
    console.error(`IndexNow anahtar dosyası canlıda doğrulanamadı (${KEY_LOCATION} → HTTP ${keyCheck.status}). Önce deploy'un tamamlanmasını bekle.`);
    process.exit(1);
  }

  // 2. Canlı sitemap.xml'den tüm NL + EN + TR URL'lerini (ve /llms.txt'yi) topla
  const smRes = await fetch(`${BASE}/sitemap.xml`, { signal: AbortSignal.timeout(15_000) });
  if (!smRes.ok) {
    console.error(`sitemap.xml okunamadı: HTTP ${smRes.status}`);
    process.exit(1);
  }
  const xml = await smRes.text();
  const seen = new Set();
  const allUrls = [];
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = m[1].trim();
    if (u.startsWith(BASE) && !seen.has(u)) {
      seen.add(u);
      allUrls.push(u);
    }
  }
  if (!seen.has(`${BASE}/llms.txt`)) allUrls.push(`${BASE}/llms.txt`);

  if (!allUrls.length) {
    console.error("Gönderilecek URL bulunamadı.");
    process.exit(1);
  }

  const enCount = allUrls.filter((u) => /^\/en(\/|$)/.test(u.slice(BASE.length))).length;
  const trCount = allUrls.filter((u) => /^\/tr(\/|$)/.test(u.slice(BASE.length))).length;
  const nlCount = allUrls.length - enCount - trCount;

  // 3. api.indexnow.org'a toplu POST gönder (10.000 URL / istek limiti)
  for (let i = 0; i < allUrls.length; i += BATCH_SIZE) {
    const urlList = allUrls.slice(i, i + BATCH_SIZE);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: KEY_LOCATION,
        urlList,
      }),
      signal: AbortSignal.timeout(20_000),
    });

    if (res.status !== 200 && res.status !== 202) {
      const body = await res.text().catch(() => "");
      console.error(`IndexNow yanıtı HTTP ${res.status}: ${body}`);
      process.exit(1);
    }
  }

  console.log(
    `✅ IndexNow kabul edildi (HTTP 200): ${allUrls.length} URL (NL: ${nlCount}, EN: ${enCount}, TR: ${trCount}) Bing / ChatGPT Search / DuckDuckGo'ya bildirildi.`,
  );
}

main().catch((err) => {
  console.error("IndexNow hatası:", err);
  process.exit(1);
});
