import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { marketById, resolveMarket } from "@/config/markets";
import { cityByCode } from "@/data/airports";
import { formatPrice } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { formatDayShort } from "@/lib/dates";
import { asLocale, intlLocale } from "@/lib/intl";
import { renderFallbackBrandCard, renderSpotlightDealCard } from "@/lib/og-deal-card";
import { getRoutePageData } from "@/lib/route-data";

export const runtime = "nodejs";
export const revalidate = 21600;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  nl: {
    badge: "Vliegtickets vergelijken",
    fromPrefix: "Vanaf",
    routeLabel: "Route",
    infoLabel: "Vergelijken",
    infoValue: "Gratis · Geen extra kosten",
    footer: "Volg @vluchtdealnl voor dagelijkse vluchtdeals",
  },
  tr: {
    badge: "Uçak bileti karşılaştır",
    fromPrefix: "Başlangıç",
    routeLabel: "Rota",
    infoLabel: "Karşılaştırma",
    infoValue: "Ücretsiz · Ek ücret yok",
    footer: "Günlük ucuz biletler: Telegram @vluchtdealnl",
  },
  en: {
    badge: "Compare flight deals",
    fromPrefix: "From",
    routeLabel: "Route",
    infoLabel: "Compare",
    infoValue: "Free · No extra fees",
    footer: "Follow @vluchtdealnl for daily flight deals",
  },
} as const;

function copyFor(locale: string) {
  if (locale === "tr") return COPY.tr;
  if (locale === "nl") return COPY.nl;
  return COPY.en;
}

export default async function RouteOgImage({
  params,
}: {
  params: Promise<{ locale: string; nereden: string; nereye: string }>;
}) {
  const { locale: rawLocale, nereden, nereye } = await params;
  const locale = asLocale(rawLocale);
  const loc = intlLocale(locale);
  const [route, t, tc, rates] = await Promise.all([
    getRoutePageData(nereden, nereye),
    getTranslations({ locale, namespace: "route" }),
    getTranslations({ locale, namespace: "common" }),
    getRates(),
  ]);

  if (!route) {
    return renderFallbackBrandCard();
  }

  const c = copyFor(locale);
  const cur = marketById(resolveMarket(null, null, locale)).currency;
  const fromCity = cityByCode(route.from.searchCode, locale);
  const toCity = cityByCode(route.to.searchCode, locale);
  const hasPrice = route.minPrice !== null;
  const priceText = hasPrice ? formatPrice(route.minPrice!, cur, loc, rates) : t("noPriceHero");
  const seenText = route.live && route.latestSeenAt ? t("seenOn", { date: formatDayShort(route.latestSeenAt, loc) }) : undefined;

  const roundTrip = tc("roundTrip");
  const roundTripCap = roundTrip.charAt(0).toUpperCase() + roundTrip.slice(1);

  return renderSpotlightDealCard({
    badgeText: c.badge,
    originChip: `${roundTripCap} · ${route.from.tpCode} → ${route.to.tpCode}`,
    seenText,
    fromCity,
    toCity,
    pricePrefix: hasPrice ? c.fromPrefix : undefined,
    priceText,
    priceSubtext: hasPrice ? roundTripCap : brand.domain,
    infoLeftLabel: c.routeLabel,
    infoLeftValue: `${route.from.tpCode} → ${route.to.tpCode}`,
    infoRightLabel: c.infoLabel,
    infoRightValue: c.infoValue,
    footerText: c.footer,
    domainText: brand.domain,
  });
}
