// Rota, ülke, havayolu ve arama sonuç sayfalarında isteğe bağlı ortaklık ek hizmet kartları (araç kiralama, otel, AB dışı eSIM, turlar).
// Yalnızca ilgili TP_*_URL ortam değişkeni tanımlıysa görünür; tanımsızken ölü link çizilmez.
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { activitiesPartnerUrl, carPartnerUrl, esimPartnerUrl, hotelPartnerUrl, isAffiliate } from "@/config/affiliate";
import { expandCode, findAirport } from "@/data/airports";
import { pick, type L } from "@/data/mock/routes";

/** AB/AEA ücretsiz roaming kapsamındaki ülkeler — bu ülkelerde Hollandalı yolcuya eSIM kartı gösterilmez. */
const EU_ROAMING_COUNTRIES = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL",
  "PT", "RO", "SK", "SI", "ES", "SE",
]);

/** Localrent'in gerçek araç ağı bulunan ülkeler (New York, Londra, Paris, Curaçao gibi kapsama dışı yerlerde kart gizlenir). */
const LOCALRENT_COUNTRIES = new Set([
  "TR", "ES", "PT", "GR", "IT", "MA", "AE", "CY", "ME", "HR", "BG", "GE", "AM", "AL", "CZ", "TH",
]);

function resolveCountry(iata: string): string | null {
  const code = iata.replace(/^city:/i, "").trim().toUpperCase();
  const candidates = [...new Set([code, ...expandCode(iata, 1), ...expandCode(`city:${code}`, 1)])];
  for (const c of candidates) {
    const ap = findAirport(c);
    if (ap?.country) return ap.country.toUpperCase();
  }
  return null;
}

function isCarPartnerSupported(carUrl: string | null, iata: string): boolean {
  if (!carUrl) return false;
  if (!/localrent/i.test(carUrl)) return true;
  const country = resolveCountry(iata);
  return country ? LOCALRENT_COUNTRIES.has(country) : false;
}

function isNonEuDestination(iata: string): boolean {
  const country = resolveCountry(iata);
  return Boolean(country && !EU_ROAMING_COUNTRIES.has(country));
}

const COPY = {
  title: {
    tr: "Yolculuğunu tamamla",
    en: "Complete your trip",
    nl: "Maak je reis compleet",
    de: "Mach deine Reise komplett",
    fr: "Complète ton voyage",
    es: "Completa tu viaje",
    it: "Completa il tuo viaggio",
  } satisfies L,
  barPrefix: {
    tr: "{city} için faydalı:",
    en: "Handy for {city}:",
    nl: "Ook handig voor {city}:",
    de: "Praktisch für {city}:",
    fr: "Pratique pour {city} :",
    es: "Útil para {city}:",
    it: "Utile per {city}:",
  } satisfies L,
  pillCar: {
    tr: "Araç kirala",
    en: "Car rental",
    nl: "Auto huren",
    de: "Mietwagen",
    fr: "Location voiture",
    es: "Alquilar coche",
    it: "Noleggio auto",
  } satisfies L,
  pillEsim: {
    tr: "eSIM internet",
    en: "Travel eSIM",
    nl: "eSIM (geen EU-roaming)",
    de: "Reise-eSIM",
    fr: "eSIM voyage",
    es: "eSIM viaje",
    it: "eSIM viaggio",
  } satisfies L,
  pillActivities: {
    tr: "Turlar & biletler",
    en: "Tours & tickets",
    nl: "Excursies & tickets",
    de: "Touren & Tickets",
    fr: "Activités & billets",
    es: "Tours y entradas",
    it: "Tour e biglietti",
  } satisfies L,
  pillHotel: {
    tr: "Oteller",
    en: "Hotels",
    nl: "Hotels",
    de: "Hotels",
    fr: "Hôtels",
    es: "Hoteles",
    it: "Hotel",
  } satisfies L,
  carTitle: {
    tr: "{city} havalimanında araç kirala",
    en: "Car rental at {city} airport",
    nl: "Auto huren op luchthaven {city}",
    de: "Mietwagen am Flughafen {city}",
    fr: "Location de voiture à l'aéroport de {city}",
    es: "Alquiler de coche en el aeropuerto de {city}",
    it: "Noleggio auto all'aeroporto di {city}",
  } satisfies L,
  carDesc: {
    tr: "Havalimanından teslim al, fiyatları önden karşılaştır.",
    en: "Pick up right at the terminal and compare upfront rates.",
    nl: "Direct ophalen op de luchthaven en vooraf prijzen vergelijken.",
    de: "Direkt am Terminal abholen und Preise vorher vergleichen.",
    fr: "Récupère la voiture au terminal et compare les tarifs.",
    es: "Recoge en la terminal y compara precios sin sorpresas.",
    it: "Ritira al terminal e confronta i prezzi in anticipo.",
  } satisfies L,
  carCta: {
    tr: "Araç fiyatlarına bak →",
    en: "Compare car rentals →",
    nl: "Vergelijk huurauto's →",
    de: "Mietwagen vergleichen →",
    fr: "Comparer les voitures →",
    es: "Ver alquileres →",
    it: "Confronta auto →",
  } satisfies L,
  hotelTitle: {
    tr: "{city} otellerini karşılaştır",
    en: "Compare hotels in {city}",
    nl: "Vergelijk hotels in {city}",
    de: "Hotels in {city} vergleichen",
    fr: "Comparer les hôtels à {city}",
    es: "Comparar hoteles en {city}",
    it: "Confronta hotel a {city}",
  } satisfies L,
  hotelDesc: {
    tr: "Uçuş tarihlerinle uyumlu merkezi otel ve tatil köyleri.",
    en: "Central stays and resorts matching your flight dates.",
    nl: "Centrale hotels en resorts voor jouw reisdata.",
    de: "Zentrale Hotels und Resorts passend zu deinen Flugdaten.",
    fr: "Hôtels centraux et resorts adaptés à tes dates de vol.",
    es: "Hoteles céntricos y resorts para tus fechas de vuelo.",
    it: "Hotel centrali e resort per le date del tuo volo.",
  } satisfies L,
  hotelCta: {
    tr: "Otellere bak →",
    en: "Compare hotels →",
    nl: "Bekijk hotels →",
    de: "Hotels ansehen →",
    fr: "Voir les hôtels →",
    es: "Ver hoteles →",
    it: "Vedi hotel →",
  } satisfies L,
  esimTitle: {
    tr: "{city} için eSIM internet",
    en: "Travel eSIM for {city}",
    nl: "Geen EU-roaming? eSIM voor {city}",
    de: "Reise-eSIM für {city}",
    fr: "eSIM mobile pour {city}",
    es: "eSIM de viaje para {city}",
    it: "eSIM dati per {city}",
  } satisfies L,
  esimDesc: {
    tr: "Yüksek roaming ücreti olmadan indiğinde anında internete bağlan.",
    en: "Avoid high roaming fees outside the EU and get online on arrival.",
    nl: "Voorkom hoge roamingkosten buiten de EU en ga direct online na landing.",
    de: "Hohe Roamingkosten außerhalb der EU vermeiden — sofort nach Landung online.",
    fr: "Évite les frais d'itinérance hors UE et connecte-toi dès l'atterrissage.",
    es: "Evita el roaming caro fuera de la UE y conéctate al aterrizar.",
    it: "Evita il roaming caro fuori dall'UE e connettiti appena atterri.",
  } satisfies L,
  esimCta: {
    tr: "eSIM paketlerine bak →",
    en: "View eSIM plans →",
    nl: "Bekijk eSIM-bundels →",
    de: "eSIM-Tarife ansehen →",
    fr: "Voir les forfaits eSIM →",
    es: "Ver planes eSIM →",
    it: "Vedi piani eSIM →",
  } satisfies L,
  activitiesTitle: {
    tr: "{city} turları ve biletler",
    en: "Tours & tickets in {city}",
    nl: "Excursies & tickets in {city}",
    de: "Touren & Tickets in {city}",
    fr: "Activités & billets à {city}",
    es: "Tours y entradas en {city}",
    it: "Tour e biglietti a {city}",
  } satisfies L,
  activitiesDesc: {
    tr: "Müze, transfer ve popüler aktiviteleri sıra beklemeden önceden ayırt.",
    en: "Book top attractions, skip-the-line tickets and day trips ahead.",
    nl: "Boek populaire bezienswaardigheden, transfers en dagtrips vooraf zonder wachtrij.",
    de: "Beliebte Sehenswürdigkeiten, Transfers und Tagestouren vorab buchen.",
    fr: "Réserve visites, transferts et billets coupe-file à l'avance.",
    es: "Reserva atracciones, traslados y entradas sin colas con antelación.",
    it: "Prenota attrazioni, transfer e biglietti salta-fila in anticipo.",
  } satisfies L,
  activitiesCta: {
    tr: "Aktiviteleri gör →",
    en: "Explore activities →",
    nl: "Bekijk activiteiten →",
    de: "Aktivitäten entdecken →",
    fr: "Découvrir les activités →",
    es: "Ver actividades →",
    it: "Scopri le attività →",
  } satisfies L,
  note: {
    tr: "Ortaklık bağlantısı: rezervasyonlar ilgili iş ortağı sitesinde tamamlanır, ödediğin fiyat değişmez.",
    en: "Partner link: bookings are completed on the partner site at no extra cost to you.",
    nl: "Partnerlink: boeken gebeurt bij de partner zonder extra kosten voor jou.",
    de: "Partnerlink: Die Buchung erfolgt beim Partner ohne Aufpreis für dich.",
    fr: "Lien partenaire : la réservation s'effectue chez le partenaire sans surcoût.",
    es: "Enlace de socio: la reserva se completa en la web del socio sin coste extra.",
    it: "Link partner: la prenotazione avviene sul sito del partner senza costi aggiuntivi.",
  } satisfies L,
};

export function resolveExtras(props: { city: string; iata: string; locale: string; checkin?: string; checkout?: string }) {
  if (!isAffiliate()) return null;
  const rawCarUrl = carPartnerUrl(props);
  const carUrl = isCarPartnerSupported(rawCarUrl, props.iata) ? rawCarUrl : null;
  const hotelUrl = hotelPartnerUrl(props);
  const rawEsimUrl = esimPartnerUrl(props);
  const esimUrl = rawEsimUrl && isNonEuDestination(props.iata) ? rawEsimUrl : null;
  const activitiesUrl = activitiesPartnerUrl(props);
  if (!carUrl && !hotelUrl && !esimUrl && !activitiesUrl) return null;
  return { carUrl, hotelUrl, esimUrl, activitiesUrl };
}

function CarIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

function EsimIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
  );
}

function TicketIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M13 5v2" />
      <path d="M13 17v2" />
      <path d="M13 11v2" />
    </svg>
  );
}

function HotelIcon() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  );
}

/** Arama sonuçları sayfasının EN ÜSTÜNDE (uçuş listesinin hemen üstünde) görünen tek satırlık hızlı hizmet şeridi. */
export function TripExtrasBar({
  city,
  iata,
  locale,
  checkin,
  checkout,
}: {
  city: string;
  iata: string;
  locale: string;
  checkin?: string;
  checkout?: string;
}) {
  const extras = resolveExtras({ city, iata, locale, checkin, checkout });
  if (!extras) return null;
  const { carUrl, hotelUrl, esimUrl, activitiesUrl } = extras;
  const prefix = pick(COPY.barPrefix, locale).replaceAll("{city}", city);
  const pillCls =
    "inline-flex min-h-[38px] items-center gap-1.5 rounded-pill border-2 border-solid border-line bg-white px-3.5 py-1.5 text-[13px] font-extrabold text-ink no-underline transition-colors hover:border-primary hover:text-primary whitespace-nowrap";

  return (
    <div
      data-testid="trip-extras-bar"
      className="flex flex-wrap items-center gap-2 rounded-[20px] border border-solid border-line bg-field px-4 py-2.5"
    >
      <span className="mr-1 text-[13px] font-extrabold text-muted">{prefix}</span>
      {carUrl && (
        <TrackedExternalLink
          href={carUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          eventName="car_rental_click"
          eventParams={{ destination: iata, city, placement: "search_top_bar", partner: /localrent/i.test(carUrl) ? "localrent" : "partner", locale }}
          className={pillCls}
        >
          <span className="text-primary"><CarIcon /></span>
          <span>{pick(COPY.pillCar, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </TrackedExternalLink>
      )}
      {esimUrl && (
        <TrackedExternalLink
          href={esimUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          eventName="esim_click"
          eventParams={{ destination: iata, city, placement: "search_top_bar", locale }}
          className={pillCls}
        >
          <span className="text-emerald-600"><EsimIcon /></span>
          <span>{pick(COPY.pillEsim, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </TrackedExternalLink>
      )}
      {activitiesUrl && (
        <TrackedExternalLink
          href={activitiesUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          eventName="activities_click"
          eventParams={{ destination: iata, city, placement: "search_top_bar", locale }}
          className={pillCls}
        >
          <span className="text-amber-600"><TicketIcon /></span>
          <span>{pick(COPY.pillActivities, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </TrackedExternalLink>
      )}
      {hotelUrl && (
        <TrackedExternalLink
          href={hotelUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          eventName="hotel_click"
          eventParams={{ destination: iata, city, placement: "search_top_bar", locale }}
          className={pillCls}
        >
          <span className="text-primary"><HotelIcon /></span>
          <span>{pick(COPY.pillHotel, locale)}</span>
          <span aria-hidden className="text-primary">→</span>
        </TrackedExternalLink>
      )}
    </div>
  );
}

export function TripExtras({
  city,
  iata,
  locale,
  checkin,
  checkout,
  compact = false,
}: {
  city: string;
  iata: string;
  locale: string;
  checkin?: string;
  checkout?: string;
  compact?: boolean;
}) {
  const extras = resolveExtras({ city, iata, locale, checkin, checkout });
  if (!extras) return null;
  const { carUrl, hotelUrl, esimUrl, activitiesUrl } = extras;
  const fill = (l: L) => pick(l, locale).replaceAll("{city}", city);
  const count = [hotelUrl, carUrl, esimUrl, activitiesUrl].filter(Boolean).length;
  const gridCols = count >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section
      data-testid="trip-extras"
      className={`flex flex-col gap-4 rounded-[30px] bg-field ${compact ? "p-5 md:p-6" : "p-6 md:p-8"}`}
    >
      <div className="flex flex-col gap-1">
        <h2 className={`m-0 font-display font-bold text-ink ${compact ? "text-[22px]" : "text-[26px]"}`}>{pick(COPY.title, locale)}</h2>
        <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.note, locale)}</p>
      </div>
      <div className={`grid gap-4 ${gridCols}`}>
        {hotelUrl && (
          <TrackedExternalLink
            href={hotelUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="hotel_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[14px] bg-sky text-primary">
                <HotelIcon />
              </span>
              <span className="font-display text-[19px] font-bold text-ink">{fill(COPY.hotelTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.hotelDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.hotelCta, locale)}</span>
          </TrackedExternalLink>
        )}
        {carUrl && (
          <TrackedExternalLink
            href={carUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="car_rental_click"
            eventParams={{
              destination: iata,
              city,
              placement: compact ? "search_results" : "content_page",
              partner: /localrent/i.test(carUrl) ? "localrent" : "partner",
              locale,
            }}
            className="group flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-3.5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2.5">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/visuals/car-rental.webp"
                  alt=""
                  width={720}
                  height={405}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full bg-sky object-cover transition-transform duration-300 group-hover:scale-[1.02] ${compact ? "aspect-[16/9] max-h-[126px]" : "aspect-[16/9]"}`}
                />
              </div>
              <div className="flex flex-col gap-1 px-1.5">
                <span className="font-display text-[18px] font-bold text-ink">{fill(COPY.carTitle)}</span>
                <span className="text-sm font-semibold text-muted">{pick(COPY.carDesc, locale)}</span>
              </div>
            </div>
            <span className="px-1.5 pb-1 font-display text-[15px] font-semibold text-primary">{pick(COPY.carCta, locale)}</span>
          </TrackedExternalLink>
        )}
        {esimUrl && (
          <TrackedExternalLink
            href={esimUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="esim_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="group flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-3.5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2.5">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/visuals/travel-esim.webp"
                  alt=""
                  width={720}
                  height={405}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full bg-sky object-cover transition-transform duration-300 group-hover:scale-[1.02] ${compact ? "aspect-[16/9] max-h-[126px]" : "aspect-[16/9]"}`}
                />
              </div>
              <div className="flex flex-col gap-1 px-1.5">
                <span className="font-display text-[18px] font-bold text-ink">{fill(COPY.esimTitle)}</span>
                <span className="text-sm font-semibold text-muted">{pick(COPY.esimDesc, locale)}</span>
              </div>
            </div>
            <span className="px-1.5 pb-1 font-display text-[15px] font-semibold text-primary">{pick(COPY.esimCta, locale)}</span>
          </TrackedExternalLink>
        )}
        {activitiesUrl && (
          <TrackedExternalLink
            href={activitiesUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="activities_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="group flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-3.5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-2.5">
              <div className="overflow-hidden rounded-[16px]">
                <img
                  src="/images/visuals/city-tours.webp"
                  alt=""
                  width={720}
                  height={405}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full bg-sky object-cover transition-transform duration-300 group-hover:scale-[1.02] ${compact ? "aspect-[16/9] max-h-[126px]" : "aspect-[16/9]"}`}
                />
              </div>
              <div className="flex flex-col gap-1 px-1.5">
                <span className="font-display text-[18px] font-bold text-ink">{fill(COPY.activitiesTitle)}</span>
                <span className="text-sm font-semibold text-muted">{pick(COPY.activitiesDesc, locale)}</span>
              </div>
            </div>
            <span className="px-1.5 pb-1 font-display text-[15px] font-semibold text-primary">{pick(COPY.activitiesCta, locale)}</span>
          </TrackedExternalLink>
        )}
      </div>
    </section>
  );
}
