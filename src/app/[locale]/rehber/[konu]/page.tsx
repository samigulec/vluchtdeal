import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { TelegramCta } from "@/components/TelegramCta";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { CompensationBanner } from "@/components/route/CompensationBanner";
import { esimPartnerUrl, isAffiliate } from "@/config/affiliate";
import { BRAND_SAME_AS, brand } from "@/config/brand";
import { AIRLINE_HUBS } from "@/data/airline-hubs";
import { AIRPORT_HUBS } from "@/data/airport-hubs";
import { COUNTRY_HUBS } from "@/data/country-hubs";
import { GUIDE_IMAGES, GUIDES, getAllGuideSlugs, guideBySlug } from "@/data/guides";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, alternatesForContent, fitTitle, safeJsonLd, socialMeta } from "@/lib/seo";

type Params = { locale: string; konu: string };

export const revalidate = 86400; // 24 saat ISR

export function generateStaticParams() {
  return getAllGuideSlugs().map((konu) => ({ konu }));
}

const l = (nl: string, tr: string, en: string, de?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: en,
  es: en,
  it: en,
});

const UI = {
  home: l("Home", "Ana sayfa", "Home", "Startseite"),
  guides: l("Reisgidsen", "Seyahat rehberleri", "Travel guides", "Reiseratgeber"),
  faqTitle: l("Veelgestelde vragen", "Sık sorulan sorular", "Frequently asked questions", "Häufig gestellte Fragen"),
  moreGuides: l("Meer reisgidsen", "Diğer rehberler", "More travel guides", "Weitere Ratgeber"),
  quickLinks: l("Direct prijzen vergelijken", "Hemen fiyatları karşılaştır", "Compare live fares", "Direkt Preise vergleichen"),
  searchFlights: l("Zoek goedkope vliegtickets →", "Ucuz uçak bileti ara →", "Search cheap flights →", "Günstige Flüge suchen →"),
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, konu } = await params;
  const spec = guideBySlug(konu);
  if (!spec) return {};
  const title = pick(spec.metaTitle, locale);
  const description = pick(spec.metaDescription, locale);
  const href = { pathname: "/rehber/[konu]" as const, params: { konu } };
  return {
    title: fitTitle(title),
    description,
    alternates: alternatesForContent(href, locale, spec.metaTitle),
    ...socialMeta({ href, locale, title, description }),
  };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { locale, konu } = await params;
  const spec = guideBySlug(konu);
  if (!spec) notFound();
  setRequestLocale(locale);

  const pageUrl = absoluteUrl({ pathname: "/rehber/[konu]", params: { konu } }, locale);
  const guidesUrl = absoluteUrl("/rehber", locale);
  const homeUrl = absoluteUrl("/", locale);
  const esimUrl =
    spec.slug === "esim-buiten-de-eu" && isAffiliate()
      ? esimPartnerUrl({ city: "Turkije", iata: "IST", locale })
      : null;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(UI.home, locale), item: homeUrl },
      { "@type": "ListItem", position: 2, name: pick(UI.guides, locale), item: guidesUrl },
      { "@type": "ListItem", position: 3, name: pick(spec.badge, locale), item: pageUrl },
    ],
  };
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pick(spec.h1, locale),
    description: pick(spec.metaDescription, locale),
    dateModified: spec.updatedAt,
    publisher: { "@type": "Organization", name: brand.name, url: homeUrl, sameAs: BRAND_SAME_AS },
    mainEntityOfPage: pageUrl,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: spec.faqs.map((f) => ({
      "@type": "Question",
      name: pick(f.q, locale),
      acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) },
    })),
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />

      <SiteHeader width="page" />

      <main className="mx-auto flex max-w-page flex-col gap-10 px-4 pb-20 pt-2 md:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-primary">
            {pick(UI.home, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/rehber" prefetch={false} className="text-muted no-underline hover:text-primary">
            {pick(UI.guides, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(spec.badge, locale)}</span>
        </nav>

        <section className="grid grid-cols-1 items-center gap-6 rounded-[36px] bg-sky px-6 py-7 md:grid-cols-[1.25fr_0.95fr] md:gap-8 md:px-10 md:py-10">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center rounded-pill bg-white px-4 py-1.5 text-sm font-extrabold text-primary">
              {pick(spec.badge, locale)}
            </span>
            <h1 className="m-0 font-display text-[30px] font-bold leading-[1.12] tracking-[-0.01em] text-ink md:text-[42px]">
              {pick(spec.h1, locale)}
            </h1>
            <p className="m-0 text-base font-semibold leading-relaxed text-muted md:text-lg">
              {pick(spec.lead, locale)}
            </p>
            <div className="pt-1">
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-pill bg-primary px-6 font-display text-base font-semibold text-white no-underline hover:bg-primary-dark"
              >
                {pick(UI.searchFlights, locale)}
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-[26px] bg-white p-2 shadow-search">
            <img
              src={GUIDE_IMAGES[spec.slug]}
              alt={pick(spec.h1, locale)}
              width={720}
              height={405}
              decoding="async"
              className="block aspect-[16/9] w-full rounded-[20px] object-cover"
            />
          </div>
        </section>

        {spec.table && (
          <section className="flex flex-col gap-3">
            <div className="overflow-x-auto rounded-[28px] border-2 border-solid border-line bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b-2 border-solid border-line bg-field">
                    {spec.table.headers.map((h, i) => (
                      <th key={i} className="px-5 py-4 font-display text-[15px] font-bold text-ink">
                        {pick(h, locale)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {spec.table.rows.map((row, ri) => (
                    <tr key={ri} className="border-b border-solid border-line last:border-b-0">
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-5 py-4 align-top font-semibold ${ci === 0 ? "font-extrabold text-ink" : "text-muted"}`}
                        >
                          {pick(cell, locale)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {spec.table.footnote && (
              <p className="m-0 text-xs font-semibold text-muted">{pick(spec.table.footnote, locale)}</p>
            )}
          </section>
        )}

        <section className="grid gap-5 md:grid-cols-2">
          {spec.sections.map((s, idx) => (
            <article key={idx} className="flex flex-col gap-2.5 rounded-[28px] bg-field p-6 md:p-7">
              <h2 className="m-0 font-display text-[22px] font-bold text-ink">{pick(s.heading, locale)}</h2>
              <p className="m-0 text-[15px] font-semibold leading-relaxed text-muted">{pick(s.body, locale)}</p>
            </article>
          ))}
        </section>

        {esimUrl && (
          <section className="flex flex-col justify-between gap-4 rounded-[30px] border-2 border-solid border-emerald-200 bg-green-soft p-6 md:flex-row md:items-center md:p-7">
            <div className="flex flex-col gap-1">
              <h2 className="m-0 font-display text-[22px] font-bold text-ink md:text-[25px]">
                {locale === "tr"
                  ? "Uçmadan önce eSIM paketini 2 dakikada hazırla"
                  : locale === "en"
                    ? "Get your non-EU travel eSIM ready in 2 minutes"
                    : "Regel je reis-eSIM voor Turkije, Marokko, Dubai of Curaçao"}
              </h2>
              <p className="m-0 text-sm font-semibold text-muted">
                {locale === "tr"
                  ? "Ortaklık bağlantısı (Airalo): indiğinde yüksek roaming ücreti olmadan 4G/5G."
                  : locale === "en"
                    ? "Partner link (Airalo): instant 4G/5G on arrival with zero roaming fees."
                    : "Partnerlink (Airalo): direct 4G/5G na landing zonder roamingkosten."}
              </p>
            </div>
            <TrackedExternalLink
              href={esimUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              eventName="esim_click"
              eventParams={{ placement: "guide_esim", locale }}
              className="inline-flex min-h-[48px] flex-none items-center justify-center whitespace-nowrap rounded-pill bg-primary px-6 font-display text-[15px] font-semibold text-white no-underline hover:bg-primary-dark"
            >
              {locale === "tr" ? "eSIM paketlerine bak →" : locale === "en" ? "View eSIM plans →" : "Bekijk eSIM-bundels →"}
            </TrackedExternalLink>
          </section>
        )}

        <CompensationBanner
          locale={locale}
          placement={spec.slug === "vlucht-vertraagd-vergoeding" ? "guide_eu261" : `guide_${spec.slug}`}
          showGuideLink={spec.slug !== "vlucht-vertraagd-vergoeding"}
        />

        <TelegramCta locale={locale} placement="route" compact />

        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(UI.faqTitle, locale)}
          </h2>
          <div className="flex flex-col gap-3">
            {spec.faqs.map((f, idx) => (
              <details key={idx} className="rounded-[22px] border-2 border-solid border-line bg-white px-5 py-4">
                <summary className="cursor-pointer font-display text-[18px] font-semibold text-ink">{pick(f.q, locale)}</summary>
                <p className="mb-0 mt-2 text-[15px] font-semibold leading-relaxed text-muted">{pick(f.a, locale)}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[28px] bg-field p-6">
          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.moreGuides, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {GUIDES.filter((g) => g.slug !== spec.slug).map((g) => (
                <Link
                  key={g.slug}
                  href={{ pathname: "/rehber/[konu]", params: { konu: g.slug } }}
                  prefetch={false}
                  className="inline-flex min-h-[42px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(g.badge, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="m-0 font-display text-[20px] font-bold text-ink">{pick(UI.quickLinks, locale)}</h2>
            <div className="flex flex-wrap gap-2">
              {AIRLINE_HUBS.map((a) => (
                <Link
                  key={a.slug}
                  href={{ pathname: "/havayollari/[havayolu]", params: { havayolu: a.slug } }}
                  className="inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid border-line bg-white px-3.5 py-1 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(a.badge, locale)}
                </Link>
              ))}
              {AIRPORT_HUBS.slice(0, 4).map((h) => (
                <Link
                  key={h.slug}
                  href={{ pathname: "/kalkis/[havalimani]", params: { havalimani: h.slug } }}
                  className="inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid border-line bg-white px-3.5 py-1 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(h.badge, locale)}
                </Link>
              ))}
              {COUNTRY_HUBS.map((c) => (
                <Link
                  key={c.slug}
                  href={{ pathname: "/ulkeler/[ulke]", params: { ulke: c.slug } }}
                  className="inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid border-line bg-white px-3.5 py-1 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                >
                  {pick(c.badge, locale)}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}
