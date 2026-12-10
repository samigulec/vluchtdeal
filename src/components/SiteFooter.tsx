import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { isAffiliate } from "@/config/affiliate";
import { AIRLINE_HUBS } from "@/data/airline-hubs";
import { AIRPORT_HUBS } from "@/data/airport-hubs";
import { COUNTRY_HUBS } from "@/data/country-hubs";
import { GUIDES } from "@/data/guides";
import { HOLIDAYS } from "@/data/holidays";
import { pick } from "@/data/mock/routes";
import { routeHref } from "@/lib/search";
import { Wordmark } from "./Logo";

/** Ana sayfanın geniş altbilgisi. */
export async function SiteFooter() {
  const [t, locale] = await Promise.all([getTranslations("common.footer"), getLocale()]);
  const link = "text-muted";
  return (
    <footer className="mt-24 bg-field">
      <div className="mx-auto grid max-w-page grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-7 px-4 pb-10 pt-12 md:px-6 text-[15px]">
        <div className="flex flex-col gap-[10px]">
          <Wordmark className="text-[26px]" />
          <span className="text-muted">{t("tagline")}</span>
          <SocialLinks className="mt-2" />
        </div>
        <nav aria-label={t("company")} className="flex flex-col gap-2">
          <span className="font-extrabold">{brand.name}</span>
          <Link href={{ pathname: "/", hash: "sss" }} className={link}>{t("about")}</Link>
          <Link href="/firsatlar" className={link}>{t("popular")}</Link>
          <Link href="/arac-kiralama" className={link}>
            {locale === "tr" ? "Araç kiralama" : locale === "en" ? "Car rental" : locale === "de" ? "Mietwagen" : "Auto huren"}
          </Link>
          <Link href="/gizlilik" className={link}>{t("privacy")}</Link>
        </nav>
        <nav aria-label={t("help")} className="flex flex-col gap-2">
          <span className="font-extrabold">{t("help")}</span>
          <Link href="/rehber" prefetch={false} className={link}>
            {locale === "tr" ? "Tüm seyahat rehberleri" : locale === "en" ? "All travel guides" : locale === "de" ? "Alle Reiseratgeber" : "Alle reisgidsen"}
          </Link>
          {GUIDES.map((g) => (
            <Link key={g.slug} href={{ pathname: "/rehber/[konu]", params: { konu: g.slug } }} prefetch={false} className={link}>
              {pick(g.badge, locale)}
            </Link>
          ))}
          <Link href={{ pathname: "/", hash: "sss" }} className={link}>{t("helpCenter")}</Link>
          <Link href={{ pathname: "/", hash: "sss-cancel" }} className={link}>{t("cancel")}</Link>
        </nav>
        <nav aria-label={t("popular")} className="flex flex-col gap-2">
          <span className="font-extrabold">{t("popular")}</span>
          {COUNTRY_HUBS.map((c) => (
            <Link key={c.slug} href={{ pathname: "/ulkeler/[ulke]", params: { ulke: c.slug } }} className={link}>
              {pick(c.badge, locale)}
            </Link>
          ))}
          {AIRPORT_HUBS.filter((h) => h.slug === "eindhoven" || h.slug === "dusseldorf" || h.slug === "rotterdam").map((h) => (
            <Link key={h.slug} href={{ pathname: "/kalkis/[havalimani]", params: { havalimani: h.slug } }} className={link}>
              {pick(h.badge, locale)}
            </Link>
          ))}
          {AIRLINE_HUBS.map((a) => (
            <Link key={a.slug} href={{ pathname: "/havayollari/[havayolu]", params: { havayolu: a.slug } }} className={link}>
              {pick(a.badge, locale)}
            </Link>
          ))}
          <Link href={routeHref({ from: "amsterdam", to: "istanbul" })} className={link}>{t("istanbul")}</Link>
          <Link href={routeHref({ from: "amsterdam", to: "antalya" })} className={link}>{t("antalya")}</Link>
          {HOLIDAYS.filter((h) => h.slug === "zomervakantie" || h.slug === "meivakantie" || h.slug === "bayram").map((h) => (
            <Link key={h.slug} href={{ pathname: "/tatiller/[sezon]", params: { sezon: h.slug } }} className={link}>
              {pick(h.badge, locale)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-3 border-0 border-t border-solid border-line px-6 pb-10 pt-[18px] text-sm text-muted">
        <span>© {brand.name}</span>
        <span className="flex gap-5">
          <Link href="/gizlilik" className={link}>{t("privacy")}</Link>
          <Link href="/kosullar" className={link}>{t("terms")}</Link>
          <Link href={{ pathname: "/gizlilik", hash: "cerezler" }} className={link}>{t("cookies")}</Link>
        </span>
      </div>
      <AffiliateDisclosure />
    </footer>
  );
}

/** Diğer sayfaların sade altbilgisi (Destination.dc.html). */
export async function SimpleFooter() {
  const [t, locale] = await Promise.all([getTranslations("common"), getLocale()]);
  return (
    <footer className="bg-field">
      <div className="mx-auto flex max-w-page flex-wrap justify-between gap-3 px-4 pb-10 pt-7 md:px-6 text-sm text-muted">
        <span>© {brand.name}</span>
        <SocialLinks compact />
        <span className="flex flex-wrap gap-5">
          <Link href="/rehber" prefetch={false} className="text-muted">
            {locale === "tr" ? "Rehberler" : locale === "en" ? "Guides" : locale === "de" ? "Ratgeber" : "Reisgidsen"}
          </Link>
          <Link href={{ pathname: "/", hash: "sss" }} className="text-muted">{t("footer.help")}</Link>
          <Link href="/gizlilik" className="text-muted">{t("footer.privacy")}</Link>
          <Link href="/kosullar" className="text-muted">{t("footer.terms")}</Link>
        </span>
      </div>
      <AffiliateDisclosure />
    </footer>
  );
}

function SocialIcon({ id }: { id: (typeof brand.socials)[number]["id"] }) {
  if (id === "telegram") {
    return (
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.9 4.6c.3-1.2-.5-1.8-1.5-1.4L2.6 10.1c-1.2.5-1.2 1.2-.2 1.5l4.6 1.4 10.6-6.7c.5-.3 1-.1.6.2L9.6 14.3l-.3 4.8c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l2.8-14.5Z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "pinterest") {
    return (
      <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.2 3C7.2 3 4.5 6.3 4.5 9.9c0 1.7.9 3.8 2.4 4.5.2.1.4 0 .4-.2l.3-1.4c0-.1 0-.2-.1-.4-.5-.6-.9-1.7-.9-2.7 0-2.6 2-5.1 5.4-5.1 2.9 0 4.9 2 4.9 4.7 0 3.2-1.6 5.4-3.7 5.4-1.2 0-2.1-1-1.8-2.2.3-1.4 1-2.9 1-4 0-.9-.5-1.7-1.5-1.7-1.2 0-2.2 1.2-2.2 2.9 0 1 .4 1.8.4 1.8l-1.5 6.1c-.4 1.6-.1 3.7 0 3.9 0 .1.2.2.3.1.1-.2 1.8-2.2 2.3-4.1l.9-3.4c.5.9 1.8 1.6 3.2 1.6 4.2 0 7.2-3.8 7.2-8.6C19.5 6.4 16.4 3 12.2 3Z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.6 5.8A4.8 4.8 0 0 1 15.4 3h-3.1v12.4a2.6 2.6 0 1 1-1.9-2.5V9.7a5.7 5.7 0 1 0 5 5.7V9.1a7.9 7.9 0 0 0 4.6 1.5V7.5a4.8 4.8 0 0 1-3.4-1.7Z" />
    </svg>
  );
}

function SocialLinks({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {brand.socials.map((s) => (
        <a
          key={s.id}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer me"
          aria-label={`${s.label} (${s.handle})`}
          className={
            compact
              ? "inline-flex items-center gap-1.5 text-sm font-bold text-muted no-underline transition-colors hover:text-primary"
              : "inline-flex items-center gap-1.5 rounded-pill border border-solid border-line bg-white px-3 py-1.5 text-[13px] font-extrabold text-ink no-underline transition-colors hover:border-primary hover:text-primary"
          }
        >
          <SocialIcon id={s.id} />
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  );
}

/** Ortaklık beyanı: "Fırsata git" bağlantılarından komisyon alındığı açıkça yazılır (reklam kuralları gereği). */
async function AffiliateDisclosure() {
  if (!isAffiliate()) return null;
  const t = await getTranslations("common");
  return (
    <p className="mx-auto m-0 max-w-page px-4 pb-8 text-[13px] text-muted md:px-6">{t("affiliateDisclosure", { brand: brand.name })}</p>
  );
}
