// Ana sayfada tüm seyahat hizmetlerini görünür kılan sade 4'lü kart şeridi:
// Araç kiralama (/auto-huren), AB dışı eSIM (Airalo), Excursies & tickets (Tiqets) ve Uçuş tazminatı (/gids/vlucht-vertraagd-vergoeding).
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { activitiesPartnerUrl, esimPartnerUrl, hotelPartnerUrl, isAffiliate } from "@/config/affiliate";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";

const l = (nl: string, tr: string, en: string, de?: string, fr?: string, es?: string, it?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: fr ?? en,
  es: es ?? en,
  it: it ?? en,
});

const COPY = {
  title: l(
    "Alles voor je reis op één plek",
    "Yolculuğun için her şey tek yerde",
    "Everything for your trip in one place",
    "Alles für deine Reise an einem Ort",
  ),
  subtitle: l(
    "Naast goedkope vliegtickets regel je hier ook direct je huurauto, reis-eSIM, tickets en vluchtvergoeding.",
    "Ucuz uçak biletinin yanında araç kiralama, yurt dışı eSIM, şehir turları ve rötar tazminatını tek yerden hallet.",
    "Alongside cheap flights, easily arrange airport car rental, travel eSIM, city tickets and flight delay claims.",
    "Neben günstigen Flügen findest du hier auch Mietwagen, Reise-eSIM, Tickets und Flugentschädigung.",
  ),
  carTitle: l("Auto huren op bestemming", "Varışta araç kirala", "Airport car rental", "Mietwagen am Ziel"),
  carDesc: l(
    "Vergelijk huurauto's in Spanje, Turkije, Portugal, Griekenland en Italië zonder verborgen kosten.",
    "İspanya, Türkiye, Portekiz, Yunanistan ve İtalya havalimanlarında şeffaf araç fiyatları.",
    "Compare upfront airport car rental rates in Spain, Turkey, Portugal, Greece and Italy.",
    "Vergleiche transparente Mietwagenpreise in Spanien, der Türkei, Portugal, Griechenland und Italien.",
  ),
  carCta: l("Auto huren →", "Araçlara bak →", "Compare cars →", "Mietwagen →"),
  esimTitle: l("Reis-eSIM buiten de EU", "Yurt dışı eSIM internet", "Travel eSIM outside EU", "Reise-eSIM (Nicht-EU)"),
  esimDesc: l(
    "Direct internet in Turkije, Marokko, Curaçao, Dubai of de VS zonder hoge roamingkosten.",
    "Türkiye, Fas, Curaçao, Dubai ve ABD'de yüksek roaming ücreti olmadan indiğinde bağlan.",
    "Instant mobile data in Turkey, Morocco, Curaçao, Dubai or the US with no roaming shock.",
    "Sofort mobiles Internet in der Türkei, Marokko, Curaçao, Dubai oder den USA ohne Roamingkosten.",
  ),
  esimCta: l("Bekijk eSIM-bundels →", "eSIM paketleri →", "View eSIM plans →", "eSIM-Tarife →"),
  toursTitle: l("Excursies & attractietickets", "Şehir turları & biletler", "Tours & attraction tickets", "Touren & Tickets"),
  toursDesc: l(
    "Boek musea, luchthaventransfers en topbezienswaardigheden vooraf zonder wachtrij.",
    "Müze, havalimanı transferi ve popüler aktiviteleri sıra beklemeden önceden ayırt.",
    "Skip the line at top attractions, museums and airport transfers across Europe.",
    "Museen, Transfers und Top-Sehenswürdigkeiten vorab ohne Warteschlange buchen.",
  ),
  toursCta: l("Bekijk tickets →", "Aktiviteleri gör →", "Explore tickets →", "Tickets ansehen →"),
  claimTitle: l("Vlucht vertraagd? Tot €600", "Uçuş rötarı? €600'ya kadar", "Flight delayed? Up to €600", "Flug verspätet? Bis 600 €"),
  claimDesc: l(
    "3+ uur vertraging of annulering gehad? Check je wettelijke EU-vergoeding (EG 261/2004).",
    "3+ saat rötar veya iptal mi yaşadın? AB 261/2004 yasal tazminat hakkını ücretsiz kontrol et.",
    "Delayed 3+ hours or cancelled? Check your statutory EU 261/2004 compensation rights.",
    "3+ Stunden Verspätung oder annulliert? Prüfe deinen gesetzlichen EU-Anspruch.",
  ),
  claimCta: l("Check je rechten →", "Haklarını kontrol et →", "Check eligibility →", "Anspruch prüfen →"),
  compactPrefix: l("Ook direct regelen:", "Hemen hallet:", "Also arrange:", "Direkt mitbuchen:"),
  compactCar: l("Auto huren", "Araç kirala", "Car rental", "Mietwagen"),
  compactHotel: l("Hotels", "Oteller", "Hotels", "Hotels"),
  compactEsim: l("eSIM buiten EU", "Yurt dışı eSIM", "Travel eSIM", "Reise-eSIM"),
  compactTours: l("Excursies & tickets", "Turlar & biletler", "Tours & tickets", "Touren & Tickets"),
  compactClaim: l("Vlucht vertraagd? (€600)", "Rötar tazminatı (€600)", "Flight delayed? (€600)", "Flug verspätet? (600 €)"),
};

export function TravelServicesStrip({ locale, compact = false }: { locale: string; compact?: boolean }) {
  if (!isAffiliate()) return null;
  const hotelUrl = hotelPartnerUrl({ city: "Europa", iata: "BCN", locale });
  const esimUrl = esimPartnerUrl({ city: "Turkije", iata: "IST", locale });
  const toursUrl = activitiesPartnerUrl({ city: "Europa", iata: "BCN", locale });

  if (compact) {
    const pillCls =
      "inline-flex min-h-[38px] items-center gap-1.5 rounded-pill border-2 border-solid border-line bg-white px-3.5 py-1.5 text-[13px] font-extrabold text-ink no-underline transition-colors hover:border-primary hover:text-primary whitespace-nowrap";
    return (
      <div
        data-testid="travel-services-compact"
        className="flex flex-wrap items-center gap-2 rounded-[22px] border border-solid border-line bg-field px-4 py-2.5"
      >
        <span className="mr-1 text-[13px] font-extrabold text-muted">{pick(COPY.compactPrefix, locale)}</span>
        <Link href="/arac-kiralama" className={pillCls}>
          <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
            <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
            <circle cx="7" cy="17" r="2" />
            <path d="M9 17h6" />
            <circle cx="17" cy="17" r="2" />
          </svg>
          <span>{pick(COPY.compactCar, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </Link>
        {hotelUrl && (
          <TrackedExternalLink
            href={hotelUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="hotel_click"
            eventParams={{ placement: "deals_top_bar", locale }}
            className={pillCls}
          >
            <span>{pick(COPY.compactHotel, locale)}</span>
            <span aria-hidden className="text-primary">→</span>
          </TrackedExternalLink>
        )}
        {esimUrl && (
          <TrackedExternalLink
            href={esimUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="esim_click"
            eventParams={{ placement: "deals_top_bar", locale }}
            className={pillCls}
          >
            <span>{pick(COPY.compactEsim, locale)}</span>
            <span aria-hidden className="text-primary">→</span>
          </TrackedExternalLink>
        )}
        {toursUrl && (
          <TrackedExternalLink
            href={toursUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="activities_click"
            eventParams={{ placement: "deals_top_bar", locale }}
            className={pillCls}
          >
            <span>{pick(COPY.compactTours, locale)}</span>
            <span aria-hidden className="text-primary">→</span>
          </TrackedExternalLink>
        )}
        <Link href={{ pathname: "/rehber/[konu]", params: { konu: "vlucht-vertraagd-vergoeding" } }} prefetch={false} className={pillCls}>
          <span>{pick(COPY.compactClaim, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </Link>
      </div>
    );
  }

  const cardCount = 2 + (esimUrl ? 1 : 0) + (toursUrl ? 1 : 0);
  const gridCols = cardCount >= 4 ? "grid-cols-2 lg:grid-cols-4" : cardCount === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2";

  const cardCls =
    "flex flex-col justify-between gap-2.5 sm:gap-3 rounded-[20px] sm:rounded-[26px] border-2 border-solid border-line bg-white p-3.5 sm:p-5 text-ink no-underline transition-colors hover:border-primary";

  return (
    <section
      aria-labelledby="travel-services-title"
      data-testid="travel-services-strip"
      className="mx-auto mt-8 max-w-page px-4 md:mt-12 md:px-6"
    >
      <div className="flex flex-col gap-4 rounded-[28px] bg-field p-4 sm:gap-5 sm:rounded-[34px] sm:p-6 md:p-8">
        <div className="flex flex-col gap-1">
          <h2 id="travel-services-title" className="m-0 font-display text-[22px] font-bold text-ink md:text-[30px]">
            {pick(COPY.title, locale)}
          </h2>
          <p className="m-0 text-xs font-semibold text-muted sm:text-sm md:text-[15px]">{pick(COPY.subtitle, locale)}</p>
        </div>

        <div className={`grid gap-2.5 sm:gap-4 ${gridCols}`}>
          <Link href="/arac-kiralama" className={cardCls}>
            <div className="flex flex-col gap-1.5 sm:gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-sky text-primary sm:h-10 sm:w-10 sm:rounded-[14px]">
                <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-bold leading-snug text-ink sm:text-[19px]">{pick(COPY.carTitle, locale)}</span>
              <span className="line-clamp-2 text-xs font-semibold leading-relaxed text-muted sm:line-clamp-none sm:text-sm">{pick(COPY.carDesc, locale)}</span>
            </div>
            <span className="font-display text-[13px] font-semibold text-primary sm:text-[15px]">{pick(COPY.carCta, locale)}</span>
          </Link>

          {esimUrl && (
            <TrackedExternalLink
              href={esimUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              eventName="esim_click"
              eventParams={{ placement: "home_services", locale }}
              className={cardCls}
            >
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-green-soft text-green-text sm:h-10 sm:w-10 sm:rounded-[14px]">
                  <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                    <line x1="12" y1="20" x2="12.01" y2="20" />
                  </svg>
                </span>
                <span className="font-display text-[15px] font-bold leading-snug text-ink sm:text-[19px]">{pick(COPY.esimTitle, locale)}</span>
                <span className="line-clamp-2 text-xs font-semibold leading-relaxed text-muted sm:line-clamp-none sm:text-sm">{pick(COPY.esimDesc, locale)}</span>
              </div>
              <span className="font-display text-[13px] font-semibold text-primary sm:text-[15px]">{pick(COPY.esimCta, locale)}</span>
            </TrackedExternalLink>
          )}

          {toursUrl && (
            <TrackedExternalLink
              href={toursUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              eventName="activities_click"
              eventParams={{ placement: "home_services", locale }}
              className={cardCls}
            >
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-sun-soft text-ink sm:h-10 sm:w-10 sm:rounded-[14px]">
                  <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M13 5v2" />
                    <path d="M13 17v2" />
                    <path d="M13 11v2" />
                  </svg>
                </span>
                <span className="font-display text-[15px] font-bold leading-snug text-ink sm:text-[19px]">{pick(COPY.toursTitle, locale)}</span>
                <span className="line-clamp-2 text-xs font-semibold leading-relaxed text-muted sm:line-clamp-none sm:text-sm">{pick(COPY.toursDesc, locale)}</span>
              </div>
              <span className="font-display text-[13px] font-semibold text-primary sm:text-[15px]">{pick(COPY.toursCta, locale)}</span>
            </TrackedExternalLink>
          )}

          <Link href={{ pathname: "/rehber/[konu]", params: { konu: "vlucht-vertraagd-vergoeding" } }} prefetch={false} className={cardCls}>
            <div className="flex flex-col gap-1.5 sm:gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] bg-coral-soft text-ink sm:h-10 sm:w-10 sm:rounded-[14px]">
                <svg aria-hidden width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-bold leading-snug text-ink sm:text-[19px]">{pick(COPY.claimTitle, locale)}</span>
              <span className="line-clamp-2 text-xs font-semibold leading-relaxed text-muted sm:line-clamp-none sm:text-sm">{pick(COPY.claimDesc, locale)}</span>
            </div>
            <span className="font-display text-[13px] font-semibold text-primary sm:text-[15px]">{pick(COPY.claimCta, locale)}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
