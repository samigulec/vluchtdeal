import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/SiteHeader";
import { SimpleFooter } from "@/components/SiteFooter";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { CarWidget } from "@/components/cars/CarWidget";
import { carPartnerUrl, carWidgetSrc } from "@/config/affiliate";
import { cityByCode, countryName } from "@/data/airports";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";
import { routeSlugsForCodes } from "@/lib/route-data";
import { absoluteUrl, alternatesFor, safeJsonLd, socialMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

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
    "Auto huren op vakantie — Vergelijk lokale autoverhuur op de luchthaven",
    "Tatil ve havalimanı araç kiralama — Yerel araçları karşılaştır",
    "Airport car rental — Compare local car hire on your holiday",
    "Mietwagen am Flughafen — Lokale Autovermietungen vergleichen",
  ),
  metaDescription: l(
    "Vergelijk huurauto's op luchthavens in Turkije, Spanje, Portugal, Italië, Griekenland, Marokko en Dubai. Direct ophalen op de luchthaven met duidelijke voorwaarden.",
    "Antalya, İzmir, Bodrum, Dalaman, Málaga, Alicante, Mallorca, Faro, Lizbon ve Marakeş havalimanlarında yerel araç kiralamalarını karşılaştır.",
    "Compare local airport car rentals across Turkey, Spain, Portugal, Italy, Greece, Morocco and Dubai with clear upfront terms.",
    "Vergleiche lokale Mietwagen an Flughäfen in der Türkei, Spanien, Portugal, Italien, Griechenland, Marokko und Dubai.",
  ),
  home: l("Home", "Ana sayfa", "Home", "Startseite"),
  badge: l("Auto huren", "Araç kiralama", "Car rental", "Mietwagen"),
  h1: l(
    "Auto huren op jouw vakantiebestemming",
    "Tatil destinasyonunda havalimanından araç kirala",
    "Compare holiday & airport car rentals",
    "Mietwagen an deinem Urlaubsziel vergleichen",
  ),
  lead: l(
    "Huur direct bij lokale aanbieders op luchthavens in Turkije, Spanje, Portugal, Griekenland, Italië, Marokko en Dubai — vaak met lage borg, duidelijke verzekeringsopties en zonder verborgen baliekosten.",
    "Türkiye, İspanya, Portekiz, Yunanistan, İtalya, Fas ve Dubai havalimanlarında yerel kiralama firmalarının araçlarını karşılaştır — net sigorta seçenekleri ve havalimanı teslimatıyla.",
    "Compare local airport car hire across Turkey, Spain, Portugal, Greece, Italy, Morocco and Dubai with transparent deposit and insurance terms.",
    "Vergleiche lokale Autovermietungen in der Türkei, Spanien, Portugal, Griechenland, Italien, Marokko und Dubai direkt am Flughafen.",
  ),
  ctaPrimary: l("Vergelijk beschikbare huurauto's →", "Uygun araçları karşılaştır →", "Compare available cars →", "Verfügbare Mietwagen ansehen →"),
  widgetTip: l(
    "Tip: de zoekbox start op Turkije (Antalya), maar je kunt direct elk ander land of vliegveld kiezen — zoals Spanje, Portugal, Griekenland, Italië, Marokko of Dubai.",
    "İpucu: arama kutusu varsayılan olarak Türkiye (Antalya) ile açılır; kutu içinden İspanya, Portekiz, Yunanistan, İtalya, Fas veya Dubai dahil dilediğin şehri seçebilirsin.",
    "Tip: the search box opens on Turkey (Antalya) by default, and you can switch to Spain, Portugal, Greece, Italy, Morocco or Dubai right inside the widget.",
    "Tipp: Das Suchfeld startet mit der Türkei (Antalya), du kannst aber direkt Spanien, Portugal, Griechenland, Italien, Marokko oder Dubai wählen.",
  ),
  partnerNote: l(
    "Partnerlink (Localrent): je boekt rechtstreeks bij de verhuurder zonder extra kosten via vluchtdeal.nl.",
    "Ortaklık bağlantısı (Localrent): rezervasyon doğrudan sağlayıcıda tamamlanır, ödediğin fiyat değişmez.",
    "Partner link (Localrent): you book directly with the provider at no extra cost through vluchtdeal.nl.",
    "Partnerlink (Localrent): Buchung direkt beim Anbieter ohne Aufpreis über vluchtdeal.nl.",
  ),
  airportsTitle: l(
    "Populaire luchthavens voor een huurauto",
    "Araç kiralama için en popüler havalimanları",
    "Popular holiday airports for car hire",
    "Beliebte Urlaubsflughäfen für Mietwagen",
  ),
  ctaCardCar: l("Bekijk huurauto's →", "Araçlara bak →", "View cars →", "Mietwagen →"),
  ctaCardFlight: l("Vliegtickets", "Uçak biletleri", "Flights", "Flüge"),
  tipsTitle: l("Waar let je op bij een huurauto?", "Araç kiralarken nelere dikkat etmeli?", "Smart car rental tips", "Tipps für deinen Mietwagen"),
  tips: [
    {
      title: l("Direct ophalen op de luchthaven", "Havalimanında hızlı teslim", "Pick up at the airport"),
      text: l(
        "Geef bij het zoeken jouw aankomstvluchtnummer door, zodat de lokale verhuurder rekening houdt met eventuele vluchtvertraging.",
        "Rezervasyon sırasında uçuş numaranı paylaş; olası uçuş rötarında yerel firma teslimat saatini buna göre ayarlar.",
        "Add your flight number during booking so the local pickup agent tracks any arrival delay.",
      ),
    },
    {
      title: l("Borg & creditcard vooraf checken", "Depozito ve kredi kartı şartı", "Check deposit & card rules"),
      text: l(
        "Bij veel lokale verhuurders zie je vooraf exact welk borgbedrag geldt en of je ook met pinpas/contant kunt betalen in plaats van een creditcard.",
        "Birçok yerel firmada depozito tutarı ve kredi kartı olmadan (banka kartı/nakit) kiralama seçeneği rezervasyon öncesinde açıkça belirtilir.",
        "Check upfront whether a credit card is required or if debit/cash deposit options are available on your chosen car.",
      ),
    },
    {
      title: l("Brandstof- en verzekeringsvoorwaarden", "Yakıt ve sigorta kapsamı", "Fuel & insurance clarity"),
      text: l(
        "Kies bij voorkeur 'vol-vol' (ophalen en inleveren met een volle tank) en bekijk het eigen risico voordat je bevestigt.",
        "Mümkünse 'dolu-dolu' yakıt politikasını seç ve onaylamadan önce muafiyet (eigen risico) tutarını kontrol et.",
        "Prefer full-to-full fuel policies and review the excess/deductible before confirming.",
      ),
    },
  ],
  faqTitle: l("Veelgestelde vragen", "Sık sorulan sorular", "Frequently asked questions", "Häufig gestellte Fragen"),
  faqs: [
    {
      q: l("In welke landen werkt de autoverhuur via vluchtdeal.nl?", "vluchtdeal.nl üzerinden hangi ülkelerde araç kiralayabilirim?", "Which countries are covered for car rentals?"),
      a: l(
        "Via onze partner Localrent vergelijk je lokale huurauto's in onder meer Turkije (Antalya, Izmir, Bodrum, Dalaman, Istanbul), Spanje (Málaga, Alicante, Mallorca, Valencia, Barcelona), Portugal (Faro, Lissabon), Griekenland, Italië, Marokko, Cyprus, Montenegro, Kroatië en Dubai.",
        "İş ortağımız Localrent üzerinden başta Türkiye (Antalya, İzmir, Bodrum, Dalaman, İstanbul), İspanya (Málaga, Alicante, Mallorca, Valencia, Barselona), Portekiz (Faro, Lizbon), Yunanistan, İtalya, Fas ve Dubai'de yerel araçları karşılaştırabilirsin.",
        "Through our partner Localrent you can compare local car rentals across Turkey, Spain, Portugal, Greece, Italy, Morocco, Cyprus, Montenegro, Croatia and Dubai.",
      ),
    },
    {
      q: l("Betaal ik extra kosten als ik via vluchtdeal.nl doorklik?", "vluchtdeal.nl üzerinden tıklayınca ekstra ücret öder miyim?", "Do I pay extra when clicking through vluchtdeal.nl?"),
      a: l(
        "Nee. De huurprijs is exact gelijk aan direct boeken bij de aanbieder. vluchtdeal.nl ontvangt een kleine partnervergoeding zonder dat jouw prijs stijgt.",
        "Hayır. Kiralama fiyatı doğrudan sağlayıcıdan almakla birebir aynıdır; vluchtdeal.nl yalnızca iş ortağından komisyon alır.",
        "No — the rental rate is identical to booking directly; vluchtdeal.nl earns a small referral commission at zero extra cost to you.",
      ),
    },
    {
      q: l("Kan ik ook een auto huren zonder creditcard?", "Kredi kartsız araç kiralayabilir miyim?", "Can I rent a car without a credit card?"),
      a: l(
        "Bij lokale aanbieders op Localrent zijn er in veel populaire bestemmingen (zoals Antalya, Málaga en Faro) auto's beschikbaar zonder creditcard of met lage borg. Gebruik de filters op de boekingspagina om deze direct te selecteren.",
        "Antalya, Málaga ve Faro gibi popüler destinasyonlarda Localrent üzerindeki birçok yerel firmada kredi kartsız veya düşük depozitolu araç seçenekleri bulunur; filtrelerden hemen seçebilirsin.",
        "Many local suppliers on Localrent in Turkey, Spain and Portugal offer debit-card or low-deposit options — use the booking page filters to show them.",
      ),
    },
  ],
};

const CAR_DESTINATIONS: { iata: string; country: string; note: L }[] = [
  { iata: "AYT", country: "TR", note: l("Kust, Belek, Side & Alanya", "Kemer, Belek, Side ve Alanya", "Coast, Belek, Side & Alanya") },
  { iata: "ADB", country: "TR", note: l("Çeşme, Alaçatı & Kuşadası", "Çeşme, Alaçatı ve Kuşadası", "Çeşme, Alaçatı & Kuşadası") },
  { iata: "BJV", country: "TR", note: l("Schiereiland Bodrum & baaien", "Bodrum yarımadası ve koylar", "Bodrum peninsula & bays") },
  { iata: "DLM", country: "TR", note: l("Marmaris, Fethiye & Ölüdeniz", "Marmaris, Fethiye ve Ölüdeniz", "Marmaris, Fethiye & Ölüdeniz") },
  { iata: "AGP", country: "ES", note: l("Costa del Sol, Marbella & Nerja", "Costa del Sol, Marbella ve Nerja", "Costa del Sol, Marbella & Nerja") },
  { iata: "ALC", country: "ES", note: l("Costa Blanca, Benidorm & Calpe", "Costa Blanca, Benidorm ve Calpe", "Costa Blanca, Benidorm & Calpe") },
  { iata: "PMI", country: "ES", note: l("Heel Mallorca op eigen tempo", "Tüm Mallorca'yı özgürce gez", "Explore all of Mallorca") },
  { iata: "FAO", country: "PT", note: l("Algarve, Albufeira & Lagos", "Algarve, Albufeira ve Lagos", "Algarve, Albufeira & Lagos") },
  { iata: "LIS", country: "PT", note: l("Sintra, Cascais & kustroute", "Sintra, Cascais ve sahil yolu", "Sintra, Cascais & coast") },
  { iata: "RAK", country: "MA", note: l("Atlasgebergte & Essaouira", "Atlas Dağları ve Essaouira", "Atlas Mountains & Essaouira") },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = pick(COPY.metaTitle, locale);
  const description = pick(COPY.metaDescription, locale);
  return {
    title,
    description,
    alternates: alternatesFor("/arac-kiralama", locale),
    ...socialMeta({ href: "/arac-kiralama", locale, title, description }),
  };
}

export default async function CarRentalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const mainCarUrl = carPartnerUrl({ city: "Antalya", iata: "AYT", locale });
  const widgetSrc = carWidgetSrc();

  const pageUrl = absoluteUrl("/arac-kiralama", locale);
  const homeUrl = absoluteUrl("/", locale);
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: pick(COPY.home, locale), item: homeUrl },
      { "@type": "ListItem", position: 2, name: pick(COPY.badge, locale), item: pageUrl },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COPY.faqs.map((f) => ({
      "@type": "Question",
      name: pick(f.q, locale),
      acceptedAnswer: { "@type": "Answer", text: pick(f.a, locale) },
    })),
  };

  return (
    <div className="min-h-screen w-full bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqLd) }} />

      <SiteHeader width="page" />

      <main className="mx-auto flex max-w-page flex-col gap-10 px-4 pb-20 pt-2 md:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
          <Link href="/" className="text-muted no-underline hover:text-primary">
            {pick(COPY.home, locale)}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{pick(COPY.badge, locale)}</span>
        </nav>

        <section className="flex flex-col gap-5 rounded-[36px] bg-sky px-6 py-8 md:px-10 md:py-10">
          <span className="inline-flex w-fit items-center rounded-pill bg-white px-4 py-1.5 text-sm font-extrabold text-primary">
            {pick(COPY.badge, locale)}
          </span>
          <h1 className="m-0 font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-ink md:text-[46px]">
            {pick(COPY.h1, locale)}
          </h1>
          <p className="m-0 max-w-[740px] text-base font-semibold leading-relaxed text-muted md:text-lg">
            {pick(COPY.lead, locale)}
          </p>

          {widgetSrc ? (
            <div className="flex flex-col gap-2.5">
              <p className="m-0 text-sm font-bold text-ink">{pick(COPY.widgetTip, locale)}</p>
              <CarWidget src={widgetSrc} />
            </div>
          ) : mainCarUrl ? (
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <TrackedExternalLink
                href={mainCarUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                eventName="car_rental_click"
                eventParams={{ destination: "ALL", placement: "car_page_hero", partner: /localrent/i.test(mainCarUrl) ? "localrent" : "partner", locale }}
                className="inline-flex min-h-[52px] items-center justify-center rounded-pill bg-primary px-7 font-display text-lg font-semibold text-white no-underline shadow-search transition-colors hover:bg-primary-dark"
              >
                {pick(COPY.ctaPrimary, locale)}
              </TrackedExternalLink>
            </div>
          ) : null}

          <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.partnerNote, locale)}</p>
        </section>

        <section className="flex flex-col gap-5">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(COPY.airportsTitle, locale)}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAR_DESTINATIONS.map((d) => {
              const city = cityByCode(d.iata, locale);
              const country = countryName(d.country, locale);
              const carHref = carPartnerUrl({ city, iata: d.iata, locale });
              const flightSlugs = routeSlugsForCodes("AMS", d.iata);
              return (
                <article
                  key={d.iata}
                  className="flex flex-col justify-between gap-4 rounded-[24px] border-2 border-solid border-line bg-white p-5 transition-colors hover:border-primary"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-[20px] font-bold text-ink">{city}</span>
                      <span className="rounded-pill bg-field px-2.5 py-0.5 text-xs font-extrabold text-muted">{d.iata}</span>
                    </div>
                    <span className="text-xs font-bold text-muted">{country}</span>
                    <span className="mt-1 text-sm font-semibold text-muted">{pick(d.note, locale)}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {carHref ? (
                      <TrackedExternalLink
                        href={carHref}
                        target="_blank"
                        rel="sponsored noopener noreferrer"
                        eventName="car_rental_click"
                        eventParams={{ destination: d.iata, city, placement: "car_page_card", partner: /localrent/i.test(carHref) ? "localrent" : "partner", locale }}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-pill bg-primary px-3.5 text-sm font-extrabold text-white no-underline hover:bg-primary-dark"
                      >
                        {pick(COPY.ctaCardCar, locale)}
                      </TrackedExternalLink>
                    ) : null}
                    {flightSlugs && (
                      <Link
                        href={{ pathname: "/ucuslar/[nereden]/[nereye]", params: flightSlugs }}
                        className="inline-flex min-h-[40px] items-center justify-center rounded-pill border-2 border-solid border-line bg-white px-3 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
                      >
                        {pick(COPY.ctaCardFlight, locale)}
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(COPY.tipsTitle, locale)}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {COPY.tips.map((t, idx) => (
              <div key={idx} className="flex flex-col gap-2 rounded-[26px] bg-field p-6">
                <h3 className="m-0 font-display text-[19px] font-bold text-ink">{pick(t.title, locale)}</h3>
                <p className="m-0 text-[15px] font-semibold leading-relaxed text-muted">{pick(t.text, locale)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="m-0 font-display text-[26px] font-bold text-ink md:text-[32px]">
            {pick(COPY.faqTitle, locale)}
          </h2>
          <div className="flex flex-col gap-3">
            {COPY.faqs.map((f, idx) => (
              <details key={idx} className="rounded-[22px] border-2 border-solid border-line bg-white px-5 py-4">
                <summary className="cursor-pointer font-display text-[18px] font-semibold text-ink">{pick(f.q, locale)}</summary>
                <p className="mb-0 mt-2 text-[15px] font-semibold leading-relaxed text-muted">{pick(f.a, locale)}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <SimpleFooter />
    </div>
  );
}
