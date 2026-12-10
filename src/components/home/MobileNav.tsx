import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { Bell, Search, Ticket } from "../icons";
import { accountsEnabled, isAffiliate } from "@/config/affiliate";

const LABELS = {
  deals: { nl: "Deals", tr: "Fırsatlar", en: "Deals", de: "Deals", fr: "Bons plans", es: "Ofertas", it: "Offerte" },
  cars: { nl: "Auto", tr: "Araç", en: "Cars", de: "Mietwagen", fr: "Voitures", es: "Coches", it: "Auto" },
  guides: { nl: "Gids", tr: "Rehber", en: "Guides", de: "Ratgeber", fr: "Guides", es: "Guías", it: "Guide" },
} as const;

type LangKey = keyof typeof LABELS.deals;
const pick = (m: Record<LangKey, string>, loc: string) => m[(loc in m ? loc : "nl") as LangKey];

/** Telefonda sabit alt gezinme: Zoeken · Deals · Auto · Gids. */
export async function MobileNav() {
  const [t, locale] = await Promise.all([getTranslations("common.bottomNav"), getLocale()]);
  const accounts = accountsEnabled();
  const item = "flex min-h-[44px] flex-col items-center justify-center gap-[3px] py-2 text-[12px] no-underline";
  return (
    <nav
      aria-label={t("label")}
      className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-4 border-0 border-t border-solid border-line bg-white px-2 pb-5 pt-[6px] md:hidden"
    >
      <Link href="/" className={`${item} font-extrabold text-primary`}>
        <Search />
        <span>{t("search")}</span>
      </Link>
      <Link href="/firsatlar" className={`${item} font-bold text-muted`}>
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2c.5 4-2 6-2 10a4 4 0 0 0 8 0c0-3-1.5-5-3-7 .2 2-1 3-2 3 .5-2-.2-4.2-1-6Z" />
          <path d="M8.5 14.5A3.5 3.5 0 0 0 12 18" />
        </svg>
        <span>{pick(LABELS.deals, locale)}</span>
      </Link>
      {accounts ? (
        isAffiliate() ? (
          <Link href={{ pathname: "/hesap", hash: "alarmlar" }} className={`${item} font-bold text-muted`}>
            <Bell />
            <span>{t("alerts")}</span>
          </Link>
        ) : (
          <Link href="/biletlerim" className={`${item} font-bold text-muted`}>
            <Ticket />
            <span>{t("tickets")}</span>
          </Link>
        )
      ) : (
        <Link href="/arac-kiralama" className={`${item} font-bold text-muted`}>
          <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
          </svg>
          <span>{pick(LABELS.cars, locale)}</span>
        </Link>
      )}
      <Link href="/rehber" prefetch={false} className={`${item} font-bold text-muted`}>
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
        <span>{pick(LABELS.guides, locale)}</span>
      </Link>
    </nav>
  );
}
