"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const LABELS = {
  flights: {
    nl: "Vliegtickets",
    tr: "Uçak bileti",
    en: "Flights",
    de: "Flüge",
    fr: "Vols",
    es: "Vuelos",
    it: "Voli",
  },
  cars: {
    nl: "Auto huren",
    tr: "Araç kiralama",
    en: "Car rental",
    de: "Mietwagen",
    fr: "Voitures",
    es: "Coches",
    it: "Auto",
  },
  claim: {
    nl: "Vlucht vertraagd?",
    tr: "Rötar tazminatı",
    en: "Flight delayed?",
    de: "Flug verspätet?",
    fr: "Vol retardé ?",
    es: "¿Vuelo retrasado?",
    it: "Volo in ritardo?",
  },
  navLabel: {
    nl: "Producten",
    tr: "Ürünler",
    en: "Products",
    de: "Produkte",
    fr: "Produits",
    es: "Productos",
    it: "Prodotti",
  },
} as const;

type LangKey = keyof typeof LABELS.flights;
const pick = (m: Record<LangKey, string>, loc: string) => m[(loc in m ? loc : "nl") as LangKey];

/** Üst başlıktaki sade ürün sekmeleri (Vliegtickets · Auto huren). */
export function ProductTabs({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname();
  const isCars = pathname === "/arac-kiralama";
  const isClaim = pathname === "/rehber/[konu]";

  const base = compact
    ? "inline-flex min-h-[38px] items-center gap-1.5 rounded-pill px-3.5 py-1.5 text-[13px] font-extrabold no-underline transition-colors whitespace-nowrap"
    : "inline-flex min-h-[42px] items-center gap-2 rounded-pill px-4 py-2 text-[14px] font-extrabold no-underline transition-colors whitespace-nowrap";

  return (
    <nav aria-label={pick(LABELS.navLabel, locale)} className="inline-flex items-center gap-1 rounded-pill bg-field p-1">
      <Link
        href="/"
        aria-current={!isCars && !isClaim ? "page" : undefined}
        className={`${base} ${!isCars && !isClaim ? "bg-white text-primary shadow-sm" : "text-muted hover:text-ink"}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
        <span>{pick(LABELS.flights, locale)}</span>
      </Link>
      <Link
        href="/arac-kiralama"
        aria-current={isCars ? "page" : undefined}
        className={`${base} ${isCars ? "bg-white text-primary shadow-sm" : "text-muted hover:text-ink"}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <path d="M9 17h6" />
          <circle cx="17" cy="17" r="2" />
        </svg>
        <span>{pick(LABELS.cars, locale)}</span>
      </Link>
      <Link
        href={{ pathname: "/rehber/[konu]", params: { konu: "vlucht-vertraagd-vergoeding" } }}
        prefetch={false}
        aria-current={isClaim ? "page" : undefined}
        className={`hidden sm:inline-flex ${base.replace("inline-flex ", "")} ${isClaim ? "bg-white text-primary shadow-sm" : "text-muted hover:text-ink"}`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
        <span>{pick(LABELS.claim, locale)}</span>
      </Link>
    </nav>
  );
}
