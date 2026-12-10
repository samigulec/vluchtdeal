// Marka: tek yerden değiştirilir. Logo işareti ana karakter uçağıdır (src/components/Logo.tsx).
export const brand = {
  name: "vluchtdeal.nl",
  shortName: "vluchtdeal",
  tagline: "vluchtdeal.nl",
  /** Ana alan adı (eski flypirpir.nl Vercel'de buraya yönlendirilir) */
  domain: "vluchtdeal.nl",
  /** Resmi sosyal medya hesapları (altbilgi ve Organization sameAs şeması için tek kaynak) */
  socials: [
    { id: "telegram", label: "Telegram", handle: "@vluchtdealnl", url: "https://t.me/vluchtdealnl" },
    { id: "instagram", label: "Instagram", handle: "@vluchtdealnl", url: "https://www.instagram.com/vluchtdealnl" },
    { id: "tiktok", label: "TikTok", handle: "@vluchtdeal", url: "https://www.tiktok.com/@vluchtdeal" },
    { id: "pinterest", label: "Pinterest", handle: "@vluchtdealnl", url: "https://www.pinterest.com/vluchtdealnl/" },
  ],
} as const;

export const BRAND_SAME_AS: string[] = brand.socials.map((s) => s.url);

/** Metinlerdeki {brand} yer tutucusunu marka adıyla değiştirir (yasal metinler gibi çeviri dışı içerik için). */
export const withBrand = (s: string) => s.replaceAll("{brand}", brand.name);

/**
 * Sitenin kanonik adresi (site haritası, robots, canonical/hreflang, paylaşım önizlemeleri, e-posta bağlantıları).
 * Ortam değişkeni yalnızca ana alan adını (ya da www'sunu) gösteriyorsa kullanılır; eski bir alan adında kalmışsa
 * (ör. flypirpir.nl, alan adı geçişinden sonra) yok sayılır, yoksa Google ve paylaşım görselleri ölü adrese gider.
 */
export const siteUrl = () => {
  const fallback = `https://www.${brand.domain}`;
  const env = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (!env) return fallback;
  try {
    const host = new URL(env).hostname;
    return host === brand.domain || host === `www.${brand.domain}` ? env : fallback;
  } catch {
    return fallback;
  }
};
