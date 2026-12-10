# vluchtdeal.nl — Sürekli Geliştirme Ajanı Yol Haritası (`ROADMAP.md`)

Bu belge, Antigravity zamanlanmış ajanı (`/automation` / `/schedule`) veya çoklu ajan ekibi (`/teamwork` / `/goal`) için tek kaynaklı çalışma rehberi ve görev kuyruğudur.

---

## 1. Değişmez Güvenlik Kuralları (Guardrails)

Her otonom çalışma bu kurallara **istisnasız** uymalıdır:

1. **Doğrudan `main`'e denetimsiz push yok:** Otonom geliştirmeler ayrı bir branch'te (`agent/<tarih>-<konu>`) yapılır; yalnızca `npm run lint && npx next build && npm run e2e` (35/35) yeşil geçtikten sonra PR / özet rapor sunulur.
2. **Ana pazar Hollanda (`nl`):**
   - Kök `/` ve öneksiz tüm yollar (`/zoeken`, `/vluchten/*`, `/vanaf/*`, `/bestemmingen/*`, `/vliegtickets/*`, `/vakanties/*`, `/gids/*`, `/auto-huren`, `/deals`) her zaman **Felemenkçe (`nl`)** ve **`og:locale="nl_NL"`** dönmelidir.
   - `localeDetection` kesinlikle `false` kalmalıdır.
3. **Ortaklık gelir bütünlüğü:**
   - Travelpayouts marker (`812756`), White Label host (`zoeken.vluchtdeal.nl`), widget (`25244`) ve Localrent (`TP_CAR_URL`, yalnızca desteklenen ülkelerde) bağlantıları asla bozulmamalıdır.
   - `TP_HOTEL_URL` / `TP_CAR_URL` tanımlı değilken ölü link çizilmemelidir.
4. **Dürüst veri ilkesi:**
   - Hiçbir fiyat, bagaj ücreti veya uçuş süresi uydurulmaz.
   - `MW` çoklu-havayolu self-transfer hayalet fırsatları tarayıcıya ve otomatik Telegram gönderisine giremez.
   - GA4 (`G-DWSDH6GMSF`) yalnızca `www.vluchtdeal.nl` / `vluchtdeal.nl` alan adlarında çalışır; yerel testler ve senkron botları GA4'e veri göndermez.
5. **Cloudflare Workers uyumluluğu:**
   - Üretim ortamı Cloudflare Workers (`OpenNext`, `wrangler.jsonc`, `worker.ts`) üzerinde çalışır; Vercel'e özgü zorunlu env bağımlılığı eklenmez.

---

## 2. Periyodik Sağlık Denetimi (Her Çalışmada Önce Kontrol Et)

- [ ] `https://www.vluchtdeal.nl/` Türkçe `Accept-Language: tr-TR` başlığıyla `200 OK` ve `<html lang="nl">` dönüyor mu?
- [ ] `https://www.vluchtdeal.nl/robots.txt` arama yollarını (`/zoeken`, `/*/ara`, `/*/search`) engelliyor mu?
- [ ] `https://www.vluchtdeal.nl/sitemap.xml` geçerli XML ve `nl + tr + en` odaklı mı?
- [ ] GitHub Actions `Sync Live Card Prices` son 24 saatte en az 2 kez `success` oldu mu? (Hata varsa sebebini raporla.)
- [ ] Cloudflare Cron `30 16 * * *` (`/api/cron/telegram-daily`) `@vluchtdealnl` kanalına gerçek havayolu logolu biniş kartıyla gönderim yaptı mı?
- [ ] Ana sayfa (`AMS`) en popüler 4 kartın fiyatı canlı White Label fiyatına makul yakınlıkta mı (±€15)?

---

## 3. Tamamlanan Fazlar (Canlıda)

- [x] **İlk sayfa adayları için derin Felemenkçe rota rehberleri (`src/data/route-guides.ts`):** Faro (FAO) sıfırdan eklendi; Lissabon (LIS), Barcelona (BCN) ve Kayseri (ASR) zenginleştirildi.
- [x] **GA4 gerçek dönüşüm/tıklama olayları (`src/lib/analytics.ts`):** `car_rental_click`, `hotel_click`, `flight_search`, `deal_card_click`, `telegram_join_click`.
- [x] **3 Evergreen Felemenkçe Seyahat Rehberi (`/gids/*`):** `handbagage-regels`, `luchthavens-vergelijken`, `goedkoop-vliegen-tips` (`Article` + `FAQPage` + `BreadcrumbList` şemalı).
- [x] **Otomatik Telegram kanalı (`@vluchtdealnl`) + Havayolu Logolu Biniş Kartı OG + Canlı Doğrulamalı 9:16 Reels Üreteci (`npm run deals:reels`).**
- [x] **Yeni yüksek hacimli NL havayolu & ülke hub'ları:** `/vliegtickets/ryanair`, `/vliegtickets/klm`, `/vliegtickets/tui`, `/vliegtickets/easyjet` + `/bestemmingen/griekenland`, `/bestemmingen/italie`, `/bestemmingen/portugal`.
- [x] **Rota sayfalarında koridor bazlı havayolu el bagajı özeti (TR / EU / MA) + `/gids/*` iç link ağı.**
- [x] **`/vanaf/*` ve `/vakanties/*` sayfalarına Localrent araç kiralama (`TripExtras`) yerleşimi.**
- [x] **Altbilgi ve `Organization` `sameAs` şeması:** Telegram, Instagram (`@vluchtdealnl`) ve TikTok (`@vluchtdeal`) bağlantıları.
- [x] **Mobil Core Web Vitals (LCP / CLS) denetimi ve optimizasyonu.**

---

## 4. Sonraki Faz — Veriye Dayalı Büyüme (15–90 Gün)

- [ ] **Search Console 30 günlük kazanan sorgular:** İlk 15'e giren yeni uzun kuyruklu sorgulara (ör. belirli Yunan adaları, Kanarya Adaları, okul tatili rotaları) özel içerik ve dahili bağlantı güçlendirmesi.
- [ ] **GA4 gelir analizi:** `car_rental_click` ve `flight_search` dönüşümü en yüksek ilk 5 sayfada CTA yerleşimi ve başlık optimizasyonu.
- [ ] **Travelpayouts yeni program aktivasyonu (3. ay):** Booking.com (`TP_HOTEL_URL`) ve DiscoverCars onayı geldiğinde otel/araç kartlarının aktif edilmesi.
- [ ] **Fiyat Alarmı (`Prijsalarm`) aktivasyonu:** Resend domain doğrulaması tamamlandığında `NEXT_PUBLIC_ACCOUNTS=1` akışını son kez E2E ile doğrula.
