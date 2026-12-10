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
