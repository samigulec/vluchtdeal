"use client";

import { useLocale } from "next-intl";
import { coreCityByCode, expandMetro } from "@/data/airports-core";
import type { PopularDestination } from "@/data/mock/home";
import { Link } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import type { Deal, DealMap } from "@/lib/deals";
import { searchHref } from "@/lib/search";
import { useCurrency } from "../CurrencyProvider";

const LABELS = {
  spotted: {
    nl: "Vandaag gespot vanaf {from}:",
    tr: "{from} çıkışlı günün fırsatları:",
    en: "Spotted today from {from}:",
    de: "Heute gesichtet ab {from}:",
    fr: "Repérés aujourd'hui depuis {from} :",
    es: "Destacados hoy desde {from}:",
    it: "Offerte di oggi da {from}:",
  },
  allDeals: {
    nl: "Alle deals →",
    tr: "Tüm fırsatlar →",
    en: "All deals →",
    de: "Alle Deals →",
    fr: "Tous les bons plans →",
    es: "Todas las ofertas →",
    it: "Tutte le offerte →",
  },
} as const;

type LangKey = keyof typeof LABELS.spotted;
const pick = (m: Record<LangKey, string>, loc: string) => m[(loc in m ? loc : "nl") as LangKey];

/** Masaüstü hero'sunun hemen altında tek satırlık canlı fırsat şeridi (en ucuz 3 gerçek hedef → /zoeken). */
export function HeroDealsStrip({
  fromCodes,
  fromLabel,
  destinations,
  deals,
}: {
  fromCodes: string[];
  fromLabel: string;
  destinations: PopularDestination[];
  deals: DealMap;
}) {
  const locale = useLocale();
  const { fmtShort } = useCurrency();

  const originAirports = new Set(fromCodes.flatMap((c) => expandMetro(c)));
  const topDeals = destinations
    .filter((d) => !d.airports.some((a) => originAirports.has(a)) && !originAirports.has(d.code))
    .map((d) => ({ dest: d, deal: deals[d.id] }))
    .filter((x): x is { dest: PopularDestination; deal: Deal } => Boolean(x.deal && x.deal.price > 0 && x.deal.date))
    .sort((a, b) => a.deal.price - b.deal.price)
    .slice(0, 3);

  if (topDeals.length === 0) return null;

  return (
    <div
      data-testid="hero-deals-strip"
      className="hidden w-full max-w-[940px] flex-wrap items-center justify-center gap-2 pt-1 md:flex"
    >
      <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-muted">
        <span className="inline-block h-2 w-2 rounded-full bg-coral-vivid" aria-hidden />
        {pick(LABELS.spotted, locale).replace("{from}", fromLabel)}
      </span>
      {topDeals.map(({ dest, deal }) => (
        <Link
          key={dest.id}
          href={searchHref({
            from: fromCodes,
            to: dest.searchCode,
            date: deal.date,
            returnDate: deal.returnDate,
          })}
          onClick={() => {
            trackEvent("deal_card_click", {
              origin: fromCodes[0] ?? "AMS",
              destination: dest.code,
              category: "hero_strip",
            });
            try {
              window.sessionStorage.setItem(
                "vd.initialSort",
                JSON.stringify({
                  to: dest.searchCode.replace(/^city:/i, "").toUpperCase(),
                  date: deal.date,
                  mode: "cheap",
                  at: Date.now(),
                }),
              );
            } catch {}
          }}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-pill border border-solid border-line bg-white px-3.5 py-1 text-[13px] font-extrabold text-ink no-underline shadow-sm transition-colors hover:border-primary hover:text-primary"
        >
          <span>{coreCityByCode(dest.code, locale)}</span>
          <span className="font-display text-[14px] font-bold text-coral-vivid">{fmtShort(deal.price)}</span>
        </Link>
      ))}
      <Link
        href="/firsatlar"
        className="ml-1 inline-flex min-h-[36px] items-center text-[13px] font-extrabold text-primary no-underline hover:underline"
      >
        {pick(LABELS.allDeals, locale)}
      </Link>
    </div>
  );
}
