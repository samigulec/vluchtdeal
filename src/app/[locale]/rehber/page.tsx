// Tüm seyahat rehberlerini tek vitrinde sunan editöryal dizin sayfası (/gids, /tr/rehber, /en/guides).
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { TelegramCta } from "@/components/TelegramCta";
import { TravelServicesStrip } from "@/components/home/TravelServicesStrip";
import { BRAND_SAME_AS, brand } from "@/config/brand";
import { GUIDE_IMAGES, GUIDES } from "@/data/guides";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, alternatesForContent, fitTitle, safeJsonLd, socialMeta } from "@/lib/seo";

export const revalidate = 86400; // 24 saat ISR

const l = (nl: string, tr: string, en: string, de?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: en,
  es: en,
  it: en,
});

const COPY = {
  metaTitle: l(
    "Reisgidsen & vliegtips vanaf Nederland — Handbagage, eSIM, parkeren & vergoeding",
    "Seyahat rehberleri & uçuş ipuçları — El bagajı, eSIM, otopark ve tazminat",
    "Travel guides & flight tips from the Netherlands — Baggage, eSIM & EU rights",
    "Reiseratgeber & Flugtipps ab den Niederlanden — Gepäck, eSIM & Fluggastrechte",
  ),
  metaDescription: l(
    "Praktische reisgidsen voor vluchten vanaf Nederland: handbagageregels, Schiphol vs. Eindhoven & Düsseldorf, eSIM buiten de EU, parkeren, beste reistijd en vluchtvergoeding tot €600.",
    "Hollanda çıkışlı uçuşlar için kapsamlı seyahat rehberleri: el bagajı kuralları, havalimanı karşılaştırması, yurt dışı eSIM, otopark, en iyi dönem ve rötar tazminatı.",
    "Practical travel guides for flying from the Netherlands: cabin baggage rules, airport comparisons, non-EU eSIM, airport parking, shoulder seasons and EU 261 compensation.",
    "Praktische Reiseratgeber für Flüge ab den Niederlanden: Handgepäck, Flughafenvergleich, Reise-eSIM, Parken und Fluggastrechte.",
  ),
  home: l("Home", "Ana sayfa", "Home", "Startseite"),
  badge: l("Reisgidsen", "Seyahat Rehberleri", "Travel Guides", "Reiseratgeber"),
  h1: l(
    "Praktische reisgidsen voor slim en goedkoop vliegen",
    "Akıllı ve ekonomik uçuşlar için pratik seyahat rehberleri",
    "Practical travel guides for smarter, cheaper flights",
    "Praktische Ratgeber für günstige und entspannte Flüge",
  ),
  lead: l(
    "Van gratis handbagageregels en de goedkoopste vertrekluchthaven tot eSIM buiten de EU, vliegen met kinderen en vluchtvergoeding bij vertraging — alles overzichtelijk uitgelegd.",
    "El bagajı ölçülerinden en uygun kalkış havalimanına, AB dışı eSIM kurulumundan çocukla uçuşa ve rötar tazminatına kadar tüm pratik bilgiler tek yerde.",
    "From cabin baggage limits and choosing the right departure airport to non-EU travel eSIMs, flying with kids and EU 261 delay claims — clear, honest advice.",
    "Von Handgepäck-Maßen über den günstigsten Abflughafen bis hin zu Reise-eSIM, Fliegen mit Kindern und Entschädigung bei Verspätung.",
  ),
  readMore: l("Lees gids →", "Rehberi oku →", "Read guide →", "Ratgeber lesen →"),
  updated: l("Bijgewerkt", "Güncellendi", "Updated", "Aktualisiert"),
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = pick(COPY.metaTitle, locale);
  const description = pick(COPY.metaDescription, locale);
  return {
    title: fitTitle(title),
    description,
    alternates: alternatesForContent("/rehber", locale, COPY.metaTitle),
    ...socialMeta({ href: "/rehber", locale, title, description }),
  };
}

export default async function GuidesIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const pageUrl = absoluteUrl("/rehber", locale);
  const homeUrl = absoluteUrl("/", locale);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(COPY.home, locale), item: homeUrl },
      { "@type": "ListItem", position: 2, name: pick(COPY.badge, locale), item: pageUrl },
    ],
  };

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pick(COPY.h1, locale),
    description: pick(COPY.metaDescription, locale),
    url: pageUrl,
    publisher: { "@type": "Organization", name: brand.name, url: homeUrl, sameAs: BRAND_SAME_AS },
    hasPart: GUIDES.map((g) => ({
      "@type": "Article",
      headline: pick(g.h1, locale),
      url: absoluteUrl({ pathname: "/rehber/[konu]", params: { konu: g.slug } }, locale),
      dateModified: g.updatedAt,
    })),
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(collectionLd) }} />

      <SiteHeader width="page" />

      <main className="mx-auto flex max-w-page flex-col gap-9 px-4 pb-20 pt-2 md:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-primary">
            {pick(COPY.home, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(COPY.badge, locale)}</span>
        </nav>

        <section className="flex flex-col gap-4 rounded-[36px] bg-sky px-6 py-8 md:px-10 md:py-10">
          <span className="inline-flex w-fit items-center rounded-pill bg-white px-4 py-1.5 text-sm font-extrabold text-primary">
            {pick(COPY.badge, locale)} · {GUIDES.length}
          </span>
          <h1 className="m-0 font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-ink md:text-[46px]">
            {pick(COPY.h1, locale)}
          </h1>
          <p className="m-0 max-w-[760px] text-base font-semibold leading-relaxed text-muted md:text-lg">
            {pick(COPY.lead, locale)}
          </p>
        </section>

        <TravelServicesStrip locale={locale} compact />

        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {GUIDES.map((g) => (
            <Link
              key={g.slug}
              href={{ pathname: "/rehber/[konu]", params: { konu: g.slug } }}
              prefetch={false}
              className="group flex flex-col justify-between gap-4 rounded-[28px] border-2 border-solid border-line bg-white p-3.5 text-ink no-underline transition-colors hover:border-primary"
            >
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-[20px]">
                  <img
                    src={GUIDE_IMAGES[g.slug]}
                    alt=""
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[16/9] w-full bg-sky object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col gap-2 px-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-pill bg-sky px-3 py-1 text-xs font-extrabold text-primary">
                      {pick(g.badge, locale)}
                    </span>
                    <span className="text-xs font-semibold text-muted">
                      {pick(COPY.updated, locale)} · {g.updatedAt}
                    </span>
                  </div>
                  <h2 className="m-0 font-display text-[21px] font-bold leading-snug text-ink">
                    {pick(g.h1, locale)}
                  </h2>
                  <p className="m-0 line-clamp-3 text-sm font-semibold leading-relaxed text-muted">{pick(g.lead, locale)}</p>
                </div>
              </div>
              <span className="px-2 pb-1.5 font-display text-[15px] font-semibold text-primary">{pick(COPY.readMore, locale)}</span>
            </Link>
          ))}
        </section>

        <TelegramCta locale={locale} placement="route" compact />
      </main>

      <SimpleFooter />
    </div>
  );
}
