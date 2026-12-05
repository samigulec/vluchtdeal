import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { marketById, resolveMarket } from "@/config/markets";
import { cityByCode } from "@/data/airports";
import { formatPrice, toTry } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { getPublishedDeal } from "@/lib/deal-store";
import { formatDayWithWeekday, formatRange } from "@/lib/dates";
import { asLocale, intlLocale } from "@/lib/intl";
import { renderFallbackBrandCard, renderSpotlightDealCard } from "@/lib/og-deal-card";
import { airlineName } from "@/lib/providers/travelpayouts";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COPY = {
  nl: {
    badge: "Vluchtdeal gespot",
    datesLabel: "Reisdata",
    flightLabel: "Vlucht",
    direct: "Direct",
    stops: (n: number) => `${n} overstap`,
    footer: "Volg @vluchtdealnl voor elke deal · Gratis Telegram-kanaal",
  },
  tr: {
    badge: "Uçuş fırsatı",
    datesLabel: "Tarihler",
    flightLabel: "Uçuş",
    direct: "Direkt",
    stops: (n: number) => `${n} aktarma`,
    footer: "Günlük ucuz biletler: Telegram @vluchtdealnl",
  },
  en: {
    badge: "Flight deal spotted",
    datesLabel: "Travel dates",
    flightLabel: "Flight",
    direct: "Direct",
    stops: (n: number) => `${n} stop`,
    footer: "Follow @vluchtdealnl for daily deals · Free Telegram channel",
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
  const airlineDisplay = deal.airline ? airlineName(deal.airline) : "";
  const flightDetails = [stopsPart, airlineDisplay].filter(Boolean).join(" · ") || (deal.return_date ? t("roundTrip") : t("oneWay"));

  return renderSpotlightDealCard({
    badgeText: c.badge,
    originChip: `${deal.return_date ? t("roundTrip") : t("oneWay")} · ${deal.origin} → ${deal.destination}`,
    seenText,
    fromCity,
    toCity,
    priceText,
    priceSubtext: t("perPerson"),
    normalPriceText: normalText,
    saveBadgeText: pct > 0 ? t("saveBadge", { pct }) : undefined,
    infoLeftLabel: c.datesLabel,
    infoLeftValue: datesText,
    infoRightLabel: c.flightLabel,
    infoRightValue: flightDetails,
    footerText: c.footer,
    domainText: brand.domain,
  });
}
