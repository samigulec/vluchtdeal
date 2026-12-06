#!/usr/bin/env node
// IndexNow bildirici: canlı sitemap.xml'deki Felemenkçe kanonik URL'leri Bing, DuckDuckGo, Yandex ve ChatGPT Search'e
// (api.indexnow.org) tek toplu istekle bildirir.
//
// Kullanım:
//   npm run seo:indexnow

const HOST = "www.vluchtdeal.nl";
const BASE = `https://${HOST}`;
const KEY = "vluchtdeal-indexnow-key-2026";
const KEY_LOCATION = `${BASE}/${KEY}.txt`;

async function main() {
  // 1. Önce doğrulama dosyasının canlıda erişilebilir olduğunu kontrol et
  const keyCheck = await fetch(KEY_LOCATION, { signal: AbortSignal.timeout(10_000) });
  const keyText = (await keyCheck.text()).trim();
  if (!keyCheck.ok || keyText !== KEY) {
    console.error(`IndexNow anahtar dosyası canlıda doğrulanamadı (${KEY_LOCATION} → HTTP ${keyCheck.status}). Önce deploy'un tamamlanmasını bekle.`);
    process.exit(1);
  }

  // 2. Canlı sitemap.xml'den öncelikli Felemenkçe (öneksiz) URL'leri topla
  const smRes = await fetch(`${BASE}/sitemap.xml`, { signal: AbortSignal.timeout(15_000) });
  if (!smRes.ok) {
    console.error(`sitemap.xml okunamadı: HTTP ${smRes.status}`);
    process.exit(1);
  }
  const xml = await smRes.text();
  const allUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const nlUrls = allUrls.filter((u) => u.startsWith(BASE) && !/\/(tr|en|de|fr|es|it)(\/|$)/.test(u.slice(BASE.length)));

  if (!nlUrls.length) {
    console.error("Gönderilecek URL bulunamadı.");
    process.exit(1);
  }

  // 3. api.indexnow.org'a toplu POST gönder (Bing + ChatGPT Search + DuckDuckGo + Yandex)
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: nlUrls.slice(0, 1000),
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(15_000),
  });

  if (res.status === 200 || res.status === 202) {
    console.log(`✅ IndexNow kabul edildi (HTTP ${res.status}): ${payload.urlList.length} Felemenkçe URL Bing / ChatGPT Search / DuckDuckGo'ya bildirildi.`);
  } else {
    const body = await res.text().catch(() => "");
    console.error(`IndexNow yanıtı HTTP ${res.status}: ${body}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("IndexNow hatası:", err);
  process.exit(1);
});
