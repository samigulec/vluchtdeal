import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { marketById, resolveMarket } from "@/config/markets";
import { cityByCode } from "@/data/airports";
import { formatPrice, toTry } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { getPublishedDeal } from "@/lib/deal-store";
import { formatDayWithWeekday, formatRange } from "@/lib/dates";
import { airlineCodeFrom, knownAirlineName } from "@/lib/airlines";
import { asLocale, intlLocale } from "@/lib/intl";
import { renderFallbackBrandCard, renderSpotlightDealCard } from "@/lib/og-deal-card";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  nl: {
    badge: "Vluchtdeal gespot",
    fromLabel: "VERTREK",
    toLabel: "BESTEMMING",
    datesLabel: "Reisdata",
    flightLabel: "Maatschappij",
    multiAirlines: "Meerdere airlines",
    direct: "Direct",
    stops: (n: number) => `${n} overstap`,
    footer: "Gratis dagelijkse vluchtdeals · Telegram @vluchtdealnl",
  },
  tr: {
    badge: "Uçuş fırsatı",
    fromLabel: "KALKIŞ",
    toLabel: "VARIŞ",
    datesLabel: "Tarihler",
    flightLabel: "Havayolu",
    multiAirlines: "Çoklu havayolu",
    direct: "Direkt",
    stops: (n: number) => `${n} aktarma`,
    footer: "Günlük ucuz biletler · Telegram @vluchtdealnl",
  },
  en: {
    badge: "Flight deal spotted",
    fromLabel: "DEPARTURE",
    toLabel: "DESTINATION",
    datesLabel: "Travel dates",
    flightLabel: "Airline",
    multiAirlines: "Multiple airlines",
    direct: "Direct",
    stops: (n: number) => `${n} stop`,
    footer: "Free daily flight deals · Telegram @vluchtdealnl",
  },
} as const;

function copyFor(locale: string) {
  if (locale === "tr") return COPY.tr;
  if (locale === "nl") return COPY.nl;
  return COPY.en;
}

export default async function DealOgImage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: rawLocale, id } = await params;
  const locale = asLocale(rawLocale);
  const loc = intlLocale(locale);
  const [found, t, rates] = await Promise.all([
    getPublishedDeal(id),
    getTranslations({ locale, namespace: "deals" }),
    getRates(),
  ]);

  if (!found) {
    return renderFallbackBrandCard();
  }

  const { deal } = found;
  const c = copyFor(locale);
  const cur = marketById(resolveMarket(null, null, locale)).currency;
  const fromCity = cityByCode(deal.origin, locale);
  const toCity = cityByCode(deal.destination, locale);
  const priceText = formatPrice(toTry(deal.price_eur, "EUR", rates), cur, loc, rates);
  const normalText =
    deal.median_eur > deal.price_eur
      ? t("normalPrice", { price: formatPrice(toTry(deal.median_eur, "EUR", rates), cur, loc, rates) })
      : undefined;
  const datesText = formatRange(deal.depart, deal.return_date ?? undefined, loc);
  const pct = deal.median_eur > 0 ? Math.round(((deal.median_eur - deal.price_eur) / deal.median_eur) * 100) : 0;
  const seenText = deal.seen_at ? t("seenOn", { date: formatDayWithWeekday(deal.seen_at, loc) }) : undefined;

  const stopsPart = deal.transfers === 0 ? c.direct : typeof deal.transfers === "number" ? c.stops(deal.transfers) : "";
  const airlineDisplay = deal.airline ? knownAirlineName(deal.airline) : undefined;
  const tripLabel = deal.return_date ? t("roundTrip") : t("oneWay");

  return renderSpotlightDealCard({
    badgeText: c.badge,
    originChip: tripLabel,
    seenText,
    fromCity,
    toCity,
    fromLabel: c.fromLabel,
    toLabel: c.toLabel,
    fromCode: deal.origin,
    toCode: deal.destination,
    directBadge: stopsPart || tripLabel,
    airlineCode: airlineCodeFrom(deal.airline),
    priceText,
    priceSubtext: `${tripLabel} · ${t("perPerson")}`,
    normalPriceText: normalText,
    saveBadgeText: pct > 0 ? t("saveBadge", { pct }) : undefined,
    infoLeftLabel: c.datesLabel,
    infoLeftValue: datesText,
    infoRightLabel: c.flightLabel,
    infoRightValue: airlineDisplay || c.multiAirlines,
    footerText: c.footer,
    domainText: brand.domain,
  });
}
