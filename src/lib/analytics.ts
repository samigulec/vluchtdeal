// Hafif GA4 dönüşüm ve etkileşim olay katmanı.
// Yalnızca gerçek canlı alan adında (vluchtdeal.nl / www.vluchtdeal.nl) window.gtag tanımlıyken çalışır.

export type TrackEventName =
  | "flight_search"
  | "deal_card_click"
  | "car_rental_click"
  | "hotel_click"
  | "esim_click"
  | "activities_click"
  | "compensation_click"
  | "telegram_join_click"
  | "outbound_click";

export type TrackParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: TrackEventName, params?: TrackParams) {
  if (typeof window === "undefined") return;
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params ?? {})) {
    if (v !== undefined) clean[k] = v;
  }
  try {
    w.gtag("event", name, clean);
  } catch {
    // Analytics hatası kullanıcı akışını asla engellemez
  }
}

/**
 * Google Ads dönüşümü: ziyaretçi bir satıcıya gitti ("Fırsata git" /git bağlantısı ya da canlı widget'ta satıcı seçimi).
 * Ads kimliği (AW-…) ve dönüşüm etiketi derleme ayarlarından gelir; biri yoksa yalnızca GA4 olayı gönderilir.
 * Sayfa yeni sekmeye/satıcıya geçerken kaybolmasın diye `beacon` taşıması kullanılır.
 */
export function trackOutboundConversion(params?: TrackParams) {
  trackEvent("outbound_click", params);
  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim();
  if (!id || !/^AW-\d+$/.test(id) || !label) return;
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") return;
  try {
    w.gtag("event", "conversion", { send_to: `${id}/${label}`, transport_type: "beacon" });
  } catch {
    // Ölçüm hatası yönlendirmeyi asla engellemez
  }
}
