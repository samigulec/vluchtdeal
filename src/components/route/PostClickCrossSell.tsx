// Sunucu bileşeni: hedef şehir ve tarih için aktif ortaklık bağlantılarını çözüp
// yalnızca aktif ortaklık ürünü varsa tıklama sonrası çapraz satış penceresini bağlar.
import { compensationPartnerUrl } from "@/config/affiliate";
import { pick, type L } from "@/data/mock/routes";
import { resolveExtras } from "./TripExtras";
import { PostClickCrossSellClient, type CrossSellItem } from "./PostClickCrossSellClient";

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
  heading: l(
    "Goede reis naar {city}! Maak je trip compleet",
    "{city} yolculuğunu kolayca tamamla",
    "Ready for {city}? Complete your trip",
    "Bereit für {city}? Mach deine Reise komplett",
  ),
  subtitle: l(
    "Je vlucht is geopend in een nieuw tabblad. Regel hieronder direct de extra's voor {city}:",
    "Uçuş fırsatın yeni sekmede açıldı. {city} için ihtiyacın olan ek hizmetleri hemen buradan ayarla:",
    "Your flight opened in a new tab. Arrange your {city} travel extras right here:",
    "Dein Flug wurde in einem neuen Tab geöffnet. Hier findest du Extras für {city}:",
  ),
  close: l("Sluiten", "Kapat", "Close", "Schließen"),
  note: l(
    "Partnerlinks: je boekt rechtstreeks bij de aanbieder zonder extra kosten via vluchtdeal.nl.",
    "Ortaklık bağlantıları: rezervasyon sağlayıcıda tamamlanır, ek ücret ödemezsin.",
    "Partner links: you book directly with the provider at no extra cost.",
    "Partnerlinks: Buchung direkt beim Anbieter ohne Aufpreis.",
  ),
  hotelTitle: l("Hotels in {city}", "{city} otelleri", "Hotels in {city}", "Hotels in {city}"),
  hotelDesc: l(
    "Vergelijk hotels en appartementen voor jouw reisdata.",
    "Seçtiğin tarihler için otel ve daire fiyatlarını karşılaştır.",
    "Compare hotels and apartments for your travel dates.",
    "Vergleiche Hotels und Apartments für deine Reisedaten.",
  ),
  hotelCta: l("Bekijk hotels →", "Otellere bak →", "View hotels →", "Hotels ansehen →"),
  carTitle: l("Auto huren in {city}", "{city} araç kiralama", "Car rental in {city}", "Mietwagen in {city}"),
  carDesc: l(
    "Haal je huurauto direct op de luchthaven op met duidelijke voorwaarden.",
    "Havalimanından şeffaf şartlarla doğrudan teslim al.",
    "Pick up your rental car right at the airport with clear terms.",
    "Mietwagen direkt am Flughafen mit klaren Konditionen.",
  ),
  carCta: l("Vergelijk huurauto's →", "Araçları gör →", "Compare cars →", "Mietwagen ansehen →"),
  esimTitle: l("Reis-eSIM voor {city}", "{city} için eSIM internet", "Travel eSIM for {city}", "Reise-eSIM für {city}"),
  esimDesc: l(
    "Buiten de EU geen gratis roaming — direct online zodra je landt.",
    "AB dışı yüksek roaming ücreti olmadan indiğinde internete bağlan.",
    "Outside EU roaming — get mobile data instantly when you land.",
    "Außerhalb des EU-Roamings sofort nach der Landung online.",
  ),
  esimCta: l("Bekijk eSIM-bundels →", "eSIM paketleri →", "View eSIM plans →", "eSIM-Tarife →"),
  toursTitle: l("Tickets & excursies in {city}", "{city} turları & biletleri", "Tours & tickets in {city}", "Touren & Tickets in {city}"),
  toursDesc: l(
    "Boek bezienswaardigheden en luchthaventransfers vooraf zonder wachtrij.",
    "Popüler yerler ve havalimanı transferlerini sıra beklemeden ayırt.",
    "Skip the line at attractions and book airport transfers ahead.",
    "Sehenswürdigkeiten und Transfers vorab ohne Warteschlange.",
  ),
  toursCta: l("Bekijk tickets →", "Biletleri gör →", "Explore tickets →", "Tickets ansehen →"),
  claimTitle: l("Vlucht ooit vertraagd?", "Uçuşun gecikirse aklında olsun", "Flight delay protection", "Flug verspätet?"),
  claimDesc: l(
    "Bij 3+ uur vertraging kun je tot €600 EU-vergoeding claimen (no cure, no pay).",
    "3+ saat rötarda €600'ya kadar AB yasal tazminat hakkını ücretsiz sorgula.",
    "Delayed 3+ hours? Check up to €600 EU 261/2004 compensation for free.",
    "Bei 3+ Std. Verspätung bis zu 600 € EU-Entschädigung prüfen.",
  ),
  claimCta: l("Check vergoeding →", "Tazminat kontrolü →", "Check eligibility →", "Anspruch prüfen →"),
};

export function PostClickCrossSell({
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

  const fill = (m: L) => pick(m, locale).replaceAll("{city}", city);
  const items: CrossSellItem[] = [];

  if (extras.hotelUrl) {
    items.push({
      kind: "hotel",
      href: extras.hotelUrl,
      title: fill(COPY.hotelTitle),
      desc: pick(COPY.hotelDesc, locale),
      cta: pick(COPY.hotelCta, locale),
      eventName: "hotel_click",
      eventParams: { destination: iata, city, placement: "post_click_cross_sell", locale },
    });
  }
  if (extras.carUrl) {
    items.push({
      kind: "car",
      href: extras.carUrl,
      title: fill(COPY.carTitle),
      desc: pick(COPY.carDesc, locale),
      cta: pick(COPY.carCta, locale),
      eventName: "car_rental_click",
      eventParams: {
        destination: iata,
        city,
        placement: "post_click_cross_sell",
        partner: /localrent/i.test(extras.carUrl) ? "localrent" : "partner",
        locale,
      },
    });
  }
  if (extras.esimUrl) {
    items.push({
      kind: "esim",
      href: extras.esimUrl,
      title: fill(COPY.esimTitle),
      desc: pick(COPY.esimDesc, locale),
      cta: pick(COPY.esimCta, locale),
      eventName: "esim_click",
      eventParams: { destination: iata, city, placement: "post_click_cross_sell", locale },
    });
  }
  if (extras.activitiesUrl) {
    items.push({
      kind: "activities",
      href: extras.activitiesUrl,
      title: fill(COPY.toursTitle),
      desc: pick(COPY.toursDesc, locale),
      cta: pick(COPY.toursCta, locale),
      eventName: "activities_click",
      eventParams: { destination: iata, city, placement: "post_click_cross_sell", locale },
    });
  }

  // En fazla 4 kart göster: 3 veya daha az destinasyon ürünü varsa Compensair'i 4. kart olarak ekle
  const compUrl = compensationPartnerUrl({ city, iata, locale });
  if (compUrl && items.length < 4) {
    items.push({
      kind: "compensation",
      href: compUrl,
      title: pick(COPY.claimTitle, locale),
      desc: pick(COPY.claimDesc, locale),
      cta: pick(COPY.claimCta, locale),
      eventName: "compensation_click",
      eventParams: { destination: iata, city, placement: "post_click_cross_sell", locale },
    });
  }

  if (items.length === 0) return null;

  return (
    <PostClickCrossSellClient
      heading={fill(COPY.heading)}
      subtitle={fill(COPY.subtitle)}
      closeLabel={pick(COPY.close, locale)}
      partnerNote={pick(COPY.note, locale)}
      items={items}
    />
  );
}
