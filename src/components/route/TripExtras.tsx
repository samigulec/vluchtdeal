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
  "TR", // Türkiye (Antalya, İstanbul, İzmir, Bodrum, Dalaman, Alanya...)
  "ES", // İspanya (Málaga, Alicante, Mallorca, Ibiza, Valencia, Barselona...)
  "PT", // Portekiz (Lizbon, Faro, Porto)
  "GR", // Yunanistan (Atina, Girit, Rodos...)
  "IT", // İtalya (Roma, Milano, Sicilya...)
  "MA", // Fas (Marakeş, Kazablanka, Tanger, Nador)
  "AE", // BAE (Dubai, Abu Dabi)
  "CY", // Kıbrıs
  "ME", // Karadağ
  "HR", // Hırvatistan
  "BG", // Bulgaristan
  "GE", // Gürcistan
  "AM", // Ermenistan
  "AL", // Arnavutluk
  "CZ", // Çekya
  "TH", // Tayland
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
  // Global sağlayıcılar (ör. DiscoverCars) tüm şehirlerde görünür; Localrent yalnızca desteklediği ülkelerde.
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
  if (!isAffiliate()) return null;
  const rawCarUrl = carPartnerUrl({ city, iata, checkin, checkout, locale });
  const carUrl = isCarPartnerSupported(rawCarUrl, iata) ? rawCarUrl : null;
  const hotelUrl = hotelPartnerUrl({ city, iata, checkin, checkout, locale });
  const rawEsimUrl = esimPartnerUrl({ city, iata, checkin, checkout, locale });
  const esimUrl = rawEsimUrl && isNonEuDestination(iata) ? rawEsimUrl : null;
  const activitiesUrl = activitiesPartnerUrl({ city, iata, checkin, checkout, locale });
  if (!carUrl && !hotelUrl && !esimUrl && !activitiesUrl) return null;

  const fill = (l: L) => pick(l, locale).replaceAll("{city}", city);

  return (
    <section
      data-testid="trip-extras"
      className={`flex flex-col gap-4 rounded-[30px] bg-field ${compact ? "p-5 md:p-6" : "p-6 md:p-8"}`}
    >
      <div className="flex flex-col gap-1">
        <h2 className={`m-0 font-display font-bold text-ink ${compact ? "text-[22px]" : "text-[26px]"}`}>{pick(COPY.title, locale)}</h2>
        <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.note, locale)}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {hotelUrl && (
          <TrackedExternalLink
            href={hotelUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="hotel_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.hotelTitle)}</span>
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
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.carTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.carDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.carCta, locale)}</span>
          </TrackedExternalLink>
        )}
        {esimUrl && (
          <TrackedExternalLink
            href={esimUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="esim_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.esimTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.esimDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.esimCta, locale)}</span>
          </TrackedExternalLink>
        )}
        {activitiesUrl && (
          <TrackedExternalLink
            href={activitiesUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            eventName="activities_click"
            eventParams={{ destination: iata, city, placement: compact ? "search_results" : "content_page", locale }}
            className="flex flex-col justify-between gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-5 text-ink no-underline transition-colors hover:border-primary"
          >
            <div className="flex flex-col gap-1">
              <span className="font-display text-[20px] font-bold text-ink">{fill(COPY.activitiesTitle)}</span>
              <span className="text-sm font-semibold text-muted">{pick(COPY.activitiesDesc, locale)}</span>
            </div>
            <span className="font-display text-[15px] font-semibold text-primary">{pick(COPY.activitiesCta, locale)}</span>
          </TrackedExternalLink>
        )}
      </div>
    </section>
  );
}
