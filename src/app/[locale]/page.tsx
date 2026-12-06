import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { BRAND_SAME_AS, brand, siteUrl } from "@/config/brand";
import { alternatesFor, safeJsonLd } from "@/lib/seo";
import { HomeHeader } from "@/components/home/HomeHeader";
import { HomeView } from "@/components/home/HomeView";
import { TravelServicesStrip } from "@/components/home/TravelServicesStrip";
import { CharacterTips } from "@/components/home/CharacterTips";
import { PopularRoutes } from "@/components/home/PopularRoutes";
import { Steps } from "@/components/home/Steps";
import { PriceAlert } from "@/components/home/PriceAlert";
import { TelegramCta } from "@/components/TelegramCta";
import { accountsEnabled } from "@/config/affiliate";
import { Faq } from "@/components/home/Faq";
import { MobileNav } from "@/components/home/MobileNav";
import { SiteFooter } from "@/components/SiteFooter";
import { toTry } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { dataMode, getPopularDestinations } from "@/lib/flights";
import { getMarket } from "@/lib/market-server";
import { getDestinationDealsWithMeta, getRouteDates, popularRouteLinks, type DealMap, type RouteFactMap } from "@/lib/deals";
import { cachedRouteMonthly } from "@/lib/route-data";
import { addDays, todayIso } from "@/lib/search";


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor("/", locale) };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // Kalkış yeri ziyaretçinin ülkesine göre (Kiwi'deki gibi); sayfa bu yüzden her istekte çizilir.
  // Fiyatlar paylaşılan arama önbelleğinden gelir; hazır olmayanları tarayıcı tamamlar.
  const market = await getMarket(locale);
  // Fiyatlar beklenmez: sayfa (arama kutusu dahil) hemen gider, fiyatlı bölümler hazır olunca akışla gelir
  const dealsWithMeta = getDestinationDealsWithMeta([market.from], 3500).catch(
    (): { deals: DealMap; meta: RouteFactMap } => ({ deals: {}, meta: {} }),
  );
  const deals = dealsWithMeta.then((r) => r.deals);
  const routeLinks = popularRouteLinks(market.from);
  const routeDates = getRouteDates(market.routes).catch(() => ({}));
  const live = dataMode() === "live";
  const base = siteUrl();
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    url: base,
    logo: `${base}/og/home-nl.png`,
    sameAs: BRAND_SAME_AS,
  };
  return (
    <div className="min-h-screen w-full bg-white pb-[84px] md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(orgSchema) }} />
      <HomeHeader />
      <main>
        <HomeView
          key={market.id}
          destinations={getPopularDestinations()}
          dealsWithMeta={dealsWithMeta}
          routeLinks={routeLinks}
          live={live}
          defaults={{ today: todayIso() }}
          defaultFrom={market.from}
        />
        <TravelServicesStrip locale={locale} />
        <Suspense fallback={<CharacterTips deals={{}} from={market.from} />}>
          <TipsWithDeals deals={deals} from={market.from} />
        </Suspense>
        <Suspense fallback={<PopularRoutes routes={market.routes} dates={{}} />}>
          <RoutesWithDates routes={market.routes} dates={routeDates} live={live} />
        </Suspense>
        <Steps />
        {/* Fiyat alarmı kapalıyken ücretsiz Telegram fırsat kanalı kartı gösterilir */}
        {accountsEnabled() ? <PriceAlert defaultFrom={market.from} /> : <TelegramCta locale={locale} placement="home" />}
        <Faq />
      </main>
      <SiteFooter />
      <MobileNav />
    </div>
  );
}

async function TipsWithDeals({ deals, from }: { deals: Promise<DealMap>; from: string }) {
  return <CharacterTips deals={await deals} from={from} />;
}

async function RoutesWithDates({
  routes,
  dates,
  live,
}: {
  routes: [string, string][];
  dates: Promise<Record<string, { date: string; returnDate: string }>>;
  live: boolean;
}) {
  const [resolvedDates, prices] = await Promise.all([
    dates,
    live ? loadPopularRoutePrices(routes) : Promise.resolve({} as Record<string, number>),
  ]);
  return <PopularRoutes routes={routes} dates={resolvedDates} prices={prices} />;
}

async function loadPopularRoutePrices(routes: [string, string][]): Promise<Record<string, number>> {
  const rates = await getRates();
  const minDate = addDays(todayIso(), 2);
  const out: Record<string, number> = {};
  await Promise.all(
    routes.map(async ([from, to]) => {
      const fromTp = from.replace(/^city:/i, "").toUpperCase();
      const toTp = to.replace(/^city:/i, "").toUpperCase();
      const monthly = await cachedRouteMonthly(fromTp, toTp).catch(() => null);
      if (!monthly) return;
      let bestEur = Infinity;
      for (const m of Object.values(monthly)) {
        if (!m || m.priceEur <= 0 || m.date < minDate || !m.returnDate || m.returnDate <= m.date) continue;
        if (m.priceEur < bestEur) bestEur = m.priceEur;
      }
      if (Number.isFinite(bestEur)) {
        out[`${from}>${to}`] = toTry(bestEur, "EUR", rates);
      }
    }),
  );
  return out;
}
