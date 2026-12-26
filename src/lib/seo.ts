// SEO yardımcıları: 7 dil hreflang + x-default + kanonik adres, OpenGraph/Twitter paylaşım meta verisi ve güvenli JSON-LD serileştirme.
import type { Metadata } from "next";
import { brand, siteUrl } from "@/config/brand";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { asLocale } from "./intl";

export const OG_LOCALE: Record<string, string> = {
  tr: "tr_TR",
  en: "en_GB",
  nl: "nl_NL",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
};

export type PublicHref =
  | "/"
  | "/firsatlar"
  | "/arac-kiralama"
  | "/rehber"
  | "/gizlilik"
  | "/kosullar"
  | { pathname: "/firsatlar/[id]"; params: { id: string } }
  | { pathname: "/tatiller/[sezon]"; params: { sezon: string } }
  | { pathname: "/kalkis/[havalimani]"; params: { havalimani: string } }
  | { pathname: "/ulkeler/[ulke]"; params: { ulke: string } }
  | { pathname: "/havayollari/[havayolu]"; params: { havayolu: string } }
  | { pathname: "/rehber/[konu]"; params: { konu: string } }
  | { pathname: "/ucuslar/[nereden]/[nereye]"; params: { nereden: string; nereye: string } };

export function absoluteUrl(href: PublicHref, locale: string): string {
  const base = siteUrl();
  const path = getPathname({ href, locale: asLocale(locale) }).replace(/\/$/, "");
  return path ? `${base}${path}` : base;
}

/** Tüm 7 dil (tr, en, nl, de, fr, es, it) + x-default hreflang ve mevcut dilin kanonik adresi. */
/**
 * Uzun başlıklarda " | vluchtdeal.nl" eki eklenmez: Google ~60 karakterde keser ve marka zaten URL'de görünür.
 * Kısa başlıklar layout şablonuyla markalı kalır.
 */
export function fitTitle(title: string): NonNullable<Metadata["title"]> {
  return title.length + ` | ${brand.name}`.length > 70 ? { absolute: title } : title;
}

/**
 * Arama motorlarında dizine açık diller. nl ana pazar, tr ve en Hollanda'daki kitle, de sınır bölgesi (Düsseldorf).
 * fr/es/it sitede çalışır ama `noindex, follow`: Search Console'da "tarandı, dizine eklenmedi" listesi bu dillerin
 * Hollandaca sayfaların kopyası olan rota sayfalarıyla doluydu ve tarama bütçesini Hollanda'dan alıyordu.
 */
export const INDEXED_LOCALES = ["nl", "tr", "en", "de"] as const;
export const isIndexedLocale = (l: string) => (INDEXED_LOCALES as readonly string[]).includes(l);

export function alternatesFor(href: PublicHref, locale: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    if (isIndexedLocale(l)) languages[l] = absoluteUrl(href, l);
  }
  languages["x-default"] = absoluteUrl(href, routing.defaultLocale);
  return {
    canonical: absoluteUrl(href, locale),
    languages,
  };
}

/**
 * Metni dile göre `L` nesnesinden gelen sayfalar (rehber, ülke/havayolu/havalimanı/tatil sayfaları) için alternates.
 * Çevirisi olmayan diller İngilizce metne düşer; bu dillerin sayfaları İngilizce sayfanın kopyası olur.
 * Kopya içerik Google'da ayrı sayfa gibi yarışmasın diye: hreflang yalnızca gerçekten çevrilmiş dillere verilir,
 * çevrilmemiş bir dildeki sayfanın kanonik adresi İngilizce sayfa olur.
 */
export function alternatesForContent(
  href: PublicHref,
  locale: string,
  sample: Record<string, string>,
): NonNullable<Metadata["alternates"]> {
  const translated = (l: string) => l === "en" || (typeof sample[l] === "string" && sample[l] !== sample.en);
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    if (translated(l) && isIndexedLocale(l)) languages[l] = absoluteUrl(href, l);
  }
  languages["x-default"] = absoluteUrl(href, routing.defaultLocale);
  return {
    canonical: absoluteUrl(href, translated(locale) ? locale : "en"),
    languages,
  };
}

/**
 * Alt sayfalarda `openGraph: { title, description }` yazmak layout.tsx'teki `images`, `siteName` ve `locale`
 * alanlarını ezdiği için tüm sosyal paylaşım (WhatsApp/iMessage/Telegram/X) meta alanlarını eksiksiz döner.
 * Kendi dinamik `opengraph-image.tsx` dosyası olan sayfalarda `includeDefaultImage: false` verilir.
 */
export function socialMeta({
  href,
  locale,
  title,
  description,
  includeDefaultImage = true,
}: {
  href: PublicHref;
  locale: string;
  title: string;
  description: string;
  includeDefaultImage?: boolean;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const loc = asLocale(locale);
  const url = absoluteUrl(href, loc);
  const img = `/og/home-${loc}.png`;
  return {
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: OG_LOCALE[loc] ?? "nl_NL",
      url,
      title,
      description,
      ...(includeDefaultImage ? { images: [{ url: img, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(includeDefaultImage ? { images: [img] } : {}),
    },
  };
}

/** `<script type="application/ld+json">` içinde güvenli JSON (script kırılmasını önlemek için `<` kaçar). */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
