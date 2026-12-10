// Çerez izni (Google Consent Mode v2). Varsayılan "reddedildi"; ziyaretçi bantta seçim yapınca güncellenir.
// Seçim yalnızca bu tarayıcıda tutulur. Etiket (gtag) yalnızca canlı alan adında yüklenir, bant da yalnızca orada çıkar.

export const CONSENT_KEY = "vd-consent";
export type ConsentChoice = "granted" | "denied";

type Gtag = (...args: unknown[]) => void;
const gtagOf = (): Gtag | null => {
  if (typeof window === "undefined") return null;
  const g = (window as typeof window & { gtag?: Gtag }).gtag;
  return typeof g === "function" ? g : null;
};

/** Sayfada Google etiketi var mı (yalnızca canlı alan adında)? */
export const tagLoaded = () => gtagOf() !== null;

export function readConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Gizli sekme vb.: seçim bu sayfa için yine uygulanır
  }
  gtagOf()?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}
