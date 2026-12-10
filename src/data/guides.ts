// Hollanda odaklı kalıcı seyahat & tasarruf rehberleri (/gids/*).
// Hem yüksek hacimli bilgi aramalarından organik trafik çeker hem de Booking.com / DiscoverCars partner onayını güçlendirir.
import type { L } from "./mock/routes";

export type GuideSlug =
  | "handbagage-regels"
  | "luchthavens-vergelijken"
  | "goedkoop-vliegen-tips"
  | "vlucht-vertraagd-vergoeding"
  | "esim-buiten-de-eu"
  | "parkeren-luchthaven-nederland"
  | "beste-reistijd-turkije-spanje-griekenland"
  | "vliegen-met-kinderen-tips";

export type GuideSection = {
  heading: L;
  body: L;
  bullets?: L[];
};

export type GuideTable = {
  headers: L[];
  rows: L[][];
  footnote?: L;
};

export type GuideSpec = {
  slug: GuideSlug;
  badge: L;
  metaTitle: L;
  metaDescription: L;
  h1: L;
  lead: L;
  updatedAt: string;
  table?: GuideTable;
  sections: GuideSection[];
  faqs: { q: L; a: L }[];
};

const l = (nl: string, tr: string, en: string, de?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: en,
  es: en,
  it: en,
});

export const GUIDES: GuideSpec[] = [
  {
    slug: "handbagage-regels",
    badge: l("Handbagage gids", "El Bagajı Rehberi", "Hand Luggage Guide", "Handgepäck-Ratgeber"),
    metaTitle: l(
      "Handbagage regels: Transavia, Corendon, Ryanair, Pegasus & SunExpress",
      "El bagajı kuralları: Transavia, Corendon, Ryanair, Pegasus ve SunExpress",
      "Cabin baggage rules: Transavia, Corendon, Ryanair, Pegasus & SunExpress",
      "Handgepäck-Regeln: Transavia, Corendon, Ryanair, Pegasus & SunExpress",
    ),
    metaDescription: l(
      "Overzicht van de gratis handbagage afmetingen bij Transavia, Corendon, Ryanair, Pegasus en SunExpress. Voorkom verrassingen bij de gate en vergelijk ticketprijzen eerlijk inclusief bagage.",
      "Transavia, Corendon, Ryanair, Pegasus ve SunExpress ücretsiz koltuk altı çanta ve kabin bagajı ölçüleri. Kapıda sürpriz ücret ödemeden bagajlı toplam fiyatı karşılaştır.",
      "Compare free under-seat cabin bag dimensions for Transavia, Corendon, Ryanair, Pegasus and SunExpress so you avoid airport gate fees.",
      "Übersicht der kostenlosen Handgepäck-Maße bei Transavia, Corendon, Ryanair, Pegasus und SunExpress.",
    ),
    h1: l(
      "Handbagage regels bij vluchten vanaf Nederland",
      "Hollanda uçuşlarında el bagajı kuralları ve ölçüleri",
      "Hand luggage rules on flights from the Netherlands",
      "Handgepäck-Regeln für Flüge ab den Niederlanden",
    ),
    lead: l(
      "Een goedkoop vliegticket kan bij de gate ineens tientallen euro's duurder uitvallen als je rolkoffer niet bij het basistarief hoort. Hieronder zie je per populaire luchtvaartmaatschappij wat er standaard gratis mee mag — en hoe je eerlijk op totaalprijs vergelijkt.",
      "Ucuz görünen bir bilet, kabin valizi temel tarifeye dahil değilse havalimanı kapısında ciddi ekstra ücret çıkarabilir. Aşağıda Hollanda'dan en çok kullanılan havayollarının standart el bagajı kurallarını özetledik.",
      "A low base fare can quickly jump at the gate if a trolley bag isn't included. Below is a clear summary of standard free cabin bags across the most popular airlines flying from the Netherlands.",
      "Ein günstiger Grundtarif kann am Gate teuer werden, wenn kein Trolley enthalten ist. Hier findest du die Standardregeln der beliebtesten Airlines ab den Niederlanden.",
    ),
    updatedAt: "2026-12-05",
    table: {
      headers: [
        l("Maatschappij", "Havayolu", "Airline", "Airline"),
        l("Gratis in basistarief", "Temel tarifede ücretsiz", "Free in basic fare", "Im Basistarif kostenlos"),
        l("Rolkoffer (bovenbak)", "Kabin valizi (üst dolap)", "Overhead cabin trolley", "Trolley (Gepäckfach)"),
        l("Tip voor vergelijken", "Karşılaştırma ipucu", "Comparison tip", "Vergleichstipp"),
      ],
      rows: [
        [
          l("Transavia", "Transavia", "Transavia"),
          l("Kleine tas onder de stoel (40 × 30 × 20 cm)", "Koltuk altı küçük çanta (40 × 30 × 20 cm)", "Under-seat bag (40 × 30 × 20 cm)"),
          l("Apart bijboeken (max. 55 × 35 × 25 cm)", "Ayrıca eklenir (maks. 55 × 35 × 25 cm)", "Paid add-on (max. 55 × 35 × 25 cm)"),
          l("Boek bagage vooraf online; bij de gate is het altijd duurder.", "Bagajı önceden ekle; kapıda her zaman daha pahalıdır.", "Add bags before check-in; gate fees are higher."),
        ],
        [
          l("Corendon", "Corendon", "Corendon"),
          l("Kleine tas onder de stoel (40 × 30 × 15 cm)", "Koltuk altı küçük çanta (40 × 30 × 15 cm)", "Under-seat bag (40 × 30 × 15 cm)"),
          l("Apart bijboeken (max. 55 × 40 × 25 cm)", "Ayrıca eklenir (maks. 55 × 40 × 25 cm)", "Paid add-on (max. 55 × 40 × 25 cm)"),
          l("Vergelijk inclusief koffer naast SunExpress en TUI.", "Valiz dahil toplam fiyatı SunExpress ve TUI ile kıyasla.", "Compare total fare with luggage alongside SunExpress & TUI."),
        ],
        [
          l("Ryanair", "Ryanair", "Ryanair"),
          l("Kleine rugzak/tas onder de stoel (40 × 20 × 25 cm)", "Koltuk altı küçük sırt çantası (40 × 20 × 25 cm)", "Under-seat backpack (40 × 20 × 25 cm)"),
          l("Alleen met Priority (55 × 40 × 20 cm)", "Yalnızca Priority ile (55 × 40 × 20 cm)", "Priority required (55 × 40 × 20 cm)"),
          l("Strenge controle bij de gate op wieltjes en formaat.", "Kapıda tekerlek ve ölçü kontrolü çok sıkıdır.", "Strict gate sizing checks on wheels and depth."),
        ],
        [
          l("Pegasus", "Pegasus", "Pegasus"),
          l("Light: 1 kleine tas onder de stoel (40 × 30 × 15 cm)", "Light: 1 koltuk altı çanta (40 × 30 × 15 cm)", "Light: 1 under-seat bag (40 × 30 × 15 cm)"),
          l("Inbegrepen vanaf Saver / met toeslag", "Saver paketinden itibaren / ek ücretle", "Included from Saver or paid add-on"),
          l("Voor familiebezoek met koffer is Saver vaak gunstiger.", "Valizli aile ziyareti için Saver paketi genelde daha avantajlıdır.", "With checked luggage, Saver bundles often beat add-ons."),
        ],
        [
          l("SunExpress", "SunExpress", "SunExpress"),
          l("SunLight: kleine tas (40 × 30 × 20 cm)", "SunLight: küçük çanta (40 × 30 × 20 cm)", "SunLight: small bag (40 × 30 × 20 cm)"),
          l("SunEco / SunClassic inclusief kofferopties", "SunEco / SunClassic bagaj seçenekleri dahil", "SunEco / SunClassic include larger allowances"),
          l("Schakel het bagagefilter in op vluchtdeal.nl voor eerlijk vergelijk.", "vluchtdeal.nl'de bagaj filtresini açarak gerçek toplam fiyatı gör.", "Use the baggage filter on vluchtdeal.nl to compare totals."),
        ],
      ],
      footnote: l(
        "Let op: luchtvaartmaatschappijen passen bagageformaten en tariefbundels regelmatig aan. Controleer de exacte afmetingen altijd op de boekingspagina van de aanbieder vóór je betaalt.",
        "Not: Havayolları bagaj ölçülerini ve tarife paketlerini zaman zaman günceller. Ödeme öncesi güncel ölçüleri ilgili havayolunun ekranından mutlaka kontrol et.",
        "Note: Airlines update baggage dimensions and fare bundles periodically. Always verify exact limits on the booking page before paying.",
      ),
    },
    sections: [
      {
        heading: l("1. Zachte rugzak wint bijna altijd van een harde koffer", "1. Yumuşak sırt çantası neredeyse her zaman kazandırır", "1. A soft backpack beats a hard case"),
        body: l(
          "Omdat vrijwel elke goedkope maatschappij tegenwoordig alleen een tas onder de stoel gratis toestaat, past een flexibele rugzak van ongeveer 40 × 30 × 20 cm veel makkelijker in het pasrek bij de gate dan een kleine trolley met wieltjes.",
          "Ucuz havayollarının neredeyse tamamı artık yalnızca koltuk altı çantayı ücretsiz veriyor. Yaklaşık 40 × 30 × 20 cm ölçülerindeki yumuşak bir sırt çantası kapıdaki ölçü kutusuna tekerlekli valizden çok daha rahat sığar.",
          "Since most low-cost fares only include an under-seat personal item, a soft ~40 × 30 × 20 cm backpack fits gate sizers far more easily than a wheeled case.",
        ),
      },
      {
        heading: l("2. Vergelijk altijd inclusief de bagage die je écht meeneemt", "2. Gerçekte alacağın bagajla toplam fiyatı kıyasla", "2. Always compare total price with your actual bags"),
        body: l(
          "Een ticket van €69 zonder koffer kan uiteindelijk duurder zijn dan een vlucht van €109 waar ruimbagage of grote handbagage al bij zit. Zet daarom bij het zoeken op vluchtdeal.nl direct je bagage-aantal aan.",
          "Bagajsız €69 olan bir bilet, bagaj eklendiğinde bagajı dahil €109 olan uçuştan daha pahalıya gelebilir. Bu yüzden arama yaparken bagaj filtresini en baştan aç.",
          "A €69 bag-free ticket can easily cost more than a €109 fare that already includes luggage. Set your baggage count right when searching on vluchtdeal.nl.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Mag ik een handtas én een rugzak gratis meenemen?", "Hem el çantası hem sırt çantası ücretsiz alınır mı?", "Can I bring both a handbag and a backpack for free?"),
        a: l(
          "Bij de meeste basistarieven (zoals Ryanair, Transavia Basic, Pegasus Light) mag slechts één tas onder de stoel mee. Stop een kleine handtas of heuptasje dus in je rugzak voordat je gaat boarden.",
          "Çoğu temel tarifede (Ryanair, Transavia Basic, Pegasus Light) yalnızca tek bir koltuk altı çanta hakkı vardır; küçük el çantanı uçağa binmeden önce sırt çantanın içine koy.",
          "Most basic fares allow only one item under the seat. Tuck any small purse or sling bag inside your backpack before boarding.",
        ),
      },
      {
        q: l("Wat gebeurt er als mijn koffer te groot is bij de gate?", "Valizim kapıda büyük çıkarsa ne olur?", "What happens if my bag is oversized at the gate?"),
        a: l(
          "Dan wordt je tas in het ruim geplaatst en rekent de maatschappij een aanzienlijke gate-toeslag. Online bijboeken bij het reserveren of inchecken is vrijwel altijd veel goedkoper.",
          "Çanta uçak altına alınır ve havayolu yüksek bir kapı ücreti keser. Rezervasyon veya online check-in sırasında eklemek her zaman çok daha ucuzdur.",
          "Your bag will be checked into the hold for a steep gate fee. Adding luggage online during booking or check-in is almost always much cheaper.",
        ),
      },
    ],
  },

  {
    slug: "luchthavens-vergelijken",
    badge: l("Luchthaven gids", "Havalimanı Rehberi", "Airport Guide", "Flughafen-Guide"),
    metaTitle: l(
      "Schiphol vs Eindhoven vs Rotterdam vs Düsseldorf — Waar vlieg je het goedkoopst?",
      "Schiphol vs Eindhoven vs Rotterdam vs Düsseldorf — En ucuz nereden uçulur?",
      "Schiphol vs Eindhoven vs Rotterdam vs Düsseldorf — Which airport is cheapest?",
      "Schiphol vs. Eindhoven vs. Rotterdam vs. Düsseldorf — Wo fliegt man am günstigsten?",
    ),
    metaDescription: l(
      "Vergelijk vliegen vanaf Amsterdam Schiphol, Eindhoven, Rotterdam, Düsseldorf en Brussel. Ontdek wanneer een grensluchthaven honderden euro's per gezin scheelt.",
      "Amsterdam Schiphol, Eindhoven, Rotterdam, Düsseldorf ve Brüksel havalimanlarını karşılaştır. Okul tatillerinde sınır havalimanları neden yüzlerce euro kazandırır?",
      "Compare flying from Amsterdam Schiphol, Eindhoven, Rotterdam, Düsseldorf and Brussels — and see when border airports save hundreds per family.",
      "Vergleiche Abflüge ab Amsterdam Schiphol, Eindhoven, Rotterdam, Düsseldorf und Brüssel.",
    ),
    h1: l(
      "Schiphol, Eindhoven, Rotterdam of Düsseldorf: welke luchthaven kies je?",
      "Schiphol, Eindhoven, Rotterdam yoksa Düsseldorf mu? Hangisi daha avantajlı?",
      "Schiphol, Eindhoven, Rotterdam or Düsseldorf: which airport should you pick?",
      "Schiphol, Eindhoven, Rotterdam oder Düsseldorf: Welcher Flughafen lohnt sich?",
    ),
    lead: l(
      "Veel Nederlandse reizigers zoeken automatisch alleen vanaf Amsterdam Schiphol. Toch liggen Eindhoven, Rotterdam, Düsseldorf en Brussel vaak op minder dan anderhalf uur rijden — en tijdens Nederlandse schoolvakanties kan dat verschil honderden euro's per gezin besparen.",
      "Hollanda'daki pek çok yolcu alışkanlıkla sadece Amsterdam Schiphol'dan bakar. Oysa Eindhoven, Rotterdam, Düsseldorf ve Brüksel çoğu zaman 1–1,5 saat mesafede ve okul tatillerinde aile başına yüzlerce euro fark yaratır.",
      "Many travelers default to Amsterdam Schiphol, yet Eindhoven, Rotterdam, Düsseldorf and Brussels are often within 60–90 minutes — and during Dutch school holidays, switching airports can save hundreds per family.",
      "Viele Reisende suchen automatisch nur ab Schiphol — dabei liegen Eindhoven, Rotterdam, Düsseldorf und Brüssel oft in Reichweite und sparen in den Ferien hunderte Euro.",
    ),
    updatedAt: "2026-12-05",
    table: {
      headers: [
        l("Luchthaven", "Havalimanı", "Airport"),
        l("Sterkste bestemmingen", "En güçlü rotalar", "Strongest routes"),
        l("Belangrijkste airlines", "Öne çıkan havayolları", "Key airlines"),
        l("Grootste voordeel", "En büyük avantajı", "Biggest advantage"),
      ],
      rows: [
        [
          l("Amsterdam Schiphol (AMS)", "Amsterdam Schiphol (AMS)", "Amsterdam Schiphol (AMS)"),
          l("Curaçao, Istanbul, Antalya, intercontinentaal", "Curaçao, İstanbul, Antalya, uzun mesafe", "Curaçao, Istanbul, Antalya, long-haul"),
          l("KLM, Transavia, Corendon, Turkish Airlines, Pegasus, easyJet", "KLM, Transavia, Corendon, THY, Pegasus, easyJet", "KLM, Transavia, Corendon, Turkish Airlines, Pegasus, easyJet"),
          l("Meeste directe vluchten & directe trein onder terminal", "En çok direkt sefer + terminal altı tren", "Most nonstop flights & direct train under terminal"),
        ],
        [
          l("Eindhoven Airport (EIN)", "Eindhoven Airport (EIN)", "Eindhoven Airport (EIN)"),
          l("Málaga, Alicante, Mallorca, Valencia, Lissabon, Faro, Turkije", "Málaga, Alicante, Mallorca, Valencia, Lizbon, Faro, Türkiye", "Málaga, Alicante, Mallorca, Valencia, Lisbon, Faro, Turkey"),
          l("Transavia, Ryanair, Wizz Air, SunExpress, Pegasus", "Transavia, Ryanair, Wizz Air, SunExpress, Pegasus", "Transavia, Ryanair, Wizz Air, SunExpress, Pegasus"),
          l("Compact, snel door security & vaak laagste Spanje/Portugal-prijzen", "Kompakt, hızlı güvenlik & İspanya/Portekiz'de en düşük fiyatlar", "Compact terminal & often lowest Spain/Portugal fares"),
        ],
        [
          l("Rotterdam (RTM)", "Rotterdam (RTM)", "Rotterdam (RTM)"),
          l("Istanbul, Antalya, Izmir, Málaga, Alicante, Lissabon, Faro, Marokko", "İstanbul, Antalya, İzmir, Málaga, Alicante, Lizbon, Faro, Fas", "Istanbul, Antalya, Izmir, Málaga, Alicante, Lisbon, Faro, Morocco"),
          l("Transavia, Pegasus, SunExpress, Corendon, TUI", "Transavia, Pegasus, SunExpress, Corendon, TUI", "Transavia, Pegasus, SunExpress, Corendon, TUI"),
          l("Korte loopafstanden & rustige vertrekhal vanuit de Randstad", "Randstad için kısa yürüme mesafesi ve sakin terminal", "Short walks & stress-free Randstad departures"),
        ],
        [
          l("Düsseldorf (DUS)", "Düsseldorf (DUS)", "Düsseldorf (DUS)"),
          l("Antalya, Izmir, Ankara, Kayseri, Trabzon, Mallorca, Spanje", "Antalya, İzmir, Ankara, Kayseri, Trabzon, Mallorca, İspanya", "Antalya, Izmir, Ankara, Kayseri, Trabzon, Mallorca, Spain"),
          l("SunExpress, Eurowings, Pegasus, Corendon, Turkish Airlines", "SunExpress, Eurowings, Pegasus, Corendon, THY", "SunExpress, Eurowings, Pegasus, Corendon, Turkish Airlines"),
          l("Andere Duitse schoolvakanties = vaak fors goedkoper in NL-vakanties", "Alman okul tatilleri farklı = NL tatillerinde dev fiyat avantajı", "Different German holiday dates = huge savings in NL breaks"),
        ],
        [
          l("Brussel (BRU / CRL)", "Brüksel (BRU / CRL)", "Brussels (BRU / CRL)"),
          l("Barcelona, Marokko, Turkije, Zuid-Europa", "Barselona, Fas, Türkiye, Güney Avrupa", "Barcelona, Morocco, Turkey, Southern Europe"),
          l("Brussels Airlines, Ryanair, TUI fly, Pegasus, Royal Air Maroc", "Brussels Airlines, Ryanair, TUI fly, Pegasus, Royal Air Maroc", "Brussels Airlines, Ryanair, TUI fly, Pegasus, Royal Air Maroc"),
          l("Scherpe deals voor Zuid-Nederland (Brabant, Zeeland, Limburg)", "Güney Hollanda için çok agresif fiyatlar", "Aggressive fares for Southern Netherlands travelers"),
        ],
      ],
    },
    sections: [
      {
        heading: l("De slimme vakantie-truc: kijk over de grens", "Tatilde akıllı hamle: sınır havalimanlarını kıyasla", "The holiday trick: check across the border"),
        body: l(
          "In de Nederlandse meivakantie, herfstvakantie en zomervakantie schieten de prijzen vanaf Schiphol, Eindhoven en Rotterdam omhoog omdat heel Nederland tegelijk vertrekt. Omdat Noordrijn-Westfalen (Düsseldorf) en Vlaanderen (Brussel) vaak andere vakantieweken hebben, liggen retourtickets daar regelmatig 30% tot 50% lager.",
          "Hollanda'nın meivakantie, herfstvakantie ve zomervakantie haftalarında tüm ülke aynı anda uçtuğu için Schiphol, Eindhoven ve Rotterdam fiyatları fırlar. Kuzey Ren-Vestfalya (Düsseldorf) ve Belçika'nın tatil haftaları farklı olduğundan biletler sıkça %30–50 daha ucuz kalır.",
          "During Dutch meivakantie, autumn and summer breaks, prices spike across Dutch airports. Because North Rhine-Westphalia (Düsseldorf) and Belgium often have different school holiday weeks, flights from DUS or BRU can be 30–50% cheaper.",
        ),
      },
      {
        heading: l("Vergeet parkeren en reistijd niet mee te rekenen", "Otopark ve yol masrafını toplam hesaba kat", "Factor in parking and transit"),
        body: l(
          "Reis je alleen voor een weekendtrip van €50, dan loont ver rijden meestal niet. Maar vlieg je met een gezin van vier personen in de zomervakantie, dan verdien je een rit naar Düsseldorf of Brussel al snel terug.",
          "Tek kişi €50'luk kısa bir hafta sonu kaçamağı için uzak havalimanı değmeyebilir; ama 4 kişilik aile yaz tatilinde Düsseldorf veya Brüksel'e sürmek kolayca yüzlerce euro kazandırır.",
          "For a solo €50 weekend hop, driving far rarely pays off — but for a family of four in peak summer, driving to Düsseldorf or Brussels easily pays for itself.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Welke luchthaven is het goedkoopst voor Turkije?", "Türkiye için en ucuz havalimanı hangisi?", "Which airport is cheapest for Turkey?"),
        a: l(
          "Buiten de vakanties zijn Amsterdam, Rotterdam en Eindhoven vaak heel scherp met Pegasus, Corendon en SunExpress. Tijdens Nederlandse schoolvakanties wint Düsseldorf (DUS) regelmatig, vooral naar Antalya, Izmir, Ankara en Kayseri.",
          "Tatil dışı dönemlerde Amsterdam, Rotterdam ve Eindhoven çok rekabetçidir. Hollanda okul tatillerinde ise özellikle Antalya, İzmir, Ankara ve Kayseri için Düsseldorf (DUS) sıkça en ucuzu verir.",
          "Outside school holidays, Amsterdam, Rotterdam and Eindhoven are very competitive; during Dutch school breaks, Düsseldorf (DUS) often wins for Antalya, Izmir, Ankara and Kayseri.",
        ),
      },
      {
        q: l("Welke luchthaven is het goedkoopst voor Spanje?", "İspanya için en ucuz havalimanı hangisi?", "Which airport is cheapest for Spain?"),
        a: l(
          "Eindhoven Airport (EIN) en Rotterdam (RTM) bieden het hele jaar door veel goedkope directe vluchten naar Málaga, Alicante, Valencia, Sevilla en Mallorca met Transavia en Ryanair.",
          "Eindhoven (EIN) ve Rotterdam (RTM), Transavia ve Ryanair ile Málaga, Alicante, Valencia, Sevilla ve Mallorca'ya yıl boyu en uygun direkt fiyatları sunar.",
          "Eindhoven (EIN) and Rotterdam (RTM) offer frequent low-cost nonstop flights to Málaga, Alicante, Valencia, Seville and Mallorca year-round.",
        ),
      },
    ],
  },

  {
    slug: "goedkoop-vliegen-tips",
    badge: l("Besparen op tickets", "Tasarruf İpuçları", "Flight Savings Tips", "Spartipps"),
    metaTitle: l(
      "Goedkope vliegtickets boeken — 6 praktische tips voor Nederlandse reizigers",
      "Ucuz uçak bileti bulma rehberi — Hollanda'dan uçanlar için 6 pratik ipucu",
      "How to find cheap flights from the Netherlands — 6 practical tips",
      "Günstige Flugtickets buchen — 6 praktische Tipps ab den Niederlanden",
    ),
    metaDescription: l(
      "Ontdek wanneer vliegtickets het goedkoopst zijn in Nederland, hoe je slim om schoolvakanties heen plant en waarom flexibel zoeken op luchthaven en vertrekdag het meeste bespaart.",
      "Hollanda'dan en ucuz uçak biletini ne zaman almalı? Okul tatilleri, hafta içi uçuşlar ve havalimanı karşılaştırmasıyla tasarruf etme rehberi.",
      "Learn when flights from the Netherlands are cheapest, how to plan around school holidays, and which real tactics save the most money.",
      "Erfahre, wann Flüge ab den Niederlanden am günstigsten sind und wie du bei Ferienflügen kräftig sparst.",
    ),
    h1: l(
      "Goedkope vliegtickets vinden: 6 tips die écht werken",
      "Ucuz uçak bileti bulmanın gerçekten işe yarayan 6 yolu",
      "Finding cheap flights from the Netherlands: 6 tips that actually work",
      "Günstige Flüge finden: 6 Tipps, die wirklich funktionieren",
    ),
    lead: l(
      "Vergeet mythes zoals 'altijd op dinsdagavond boeken' of incognitomodus. Wat wél tientallen tot honderden euro's verschil maakt, zijn vertrekdag, luchthavenkeuze, bagage slim vergelijken en weten wanneer schoolvakanties pieken.",
      "'Salı gecesi al' ya da 'gizli sekmeden bak' gibi şehir efsanelerini unut. Gerçekte onlarca hatta yüzlerce euro kazandıran şeyler; doğru gün, doğru havalimanı, bagaj dahil kıyaslama ve tatil takvimini bilmektir.",
      "Forget myths like Tuesday-night booking or incognito tabs. What genuinely saves tens to hundreds of euros are departure days, comparing nearby airports, checking total bag prices and timing school breaks.",
      "Vergiss Mythen wie Dienstagnacht-Buchen. Wirklich Geld sparen flexible Reisetage, Flughafenvergleiche, Gepäckfilter und schlaues Ferientiming.",
    ),
    updatedAt: "2026-12-05",
    sections: [
      {
        heading: l("1. Vlieg op dinsdag, woensdag of zaterdagmiddag", "1. Salı, Çarşamba veya Cumartesi öğleden sonra uç", "1. Fly on Tuesday, Wednesday or Saturday afternoon"),
        body: l(
          "Vrijdagavond en zondagavond zijn de duurste momenten door weekendreizigers en zakenverkeer. Door één dag eerder of later te vertrekken (bijvoorbeeld dinsdag t/m dinsdag) zakt de retourprijs vaak direct met 20–40%.",
          "Cuma akşamı ve Pazar akşamı hafta sonu ve iş trafiği nedeniyle en pahalı saatlerdir. Sadece 1 gün kaydırarak (ör. Salı–Salı) bilet fiyatında %20–40 düşüş yakalamak çok yaygındır.",
          "Friday and Sunday evenings command the highest fares. Shifting by even one day (e.g. Tuesday to Tuesday) regularly drops fares by 20–40%.",
        ),
      },
      {
        heading: l("2. Vergelijk altijd 3 vertrekluchthavens", "2. Her zaman en az 3 kalkış havalimanını kıyasla", "2. Always compare 3 departure airports"),
        body: l(
          "Bekijk op vluchtdeal.nl niet alleen Amsterdam, maar klik ook even door naar Eindhoven, Rotterdam, Düsseldorf of Brussel. Op dezelfde datum verschilt het aanbod per luchtvaartmaatschappij enorm.",
          "vluchtdeal.nl'de yalnızca Amsterdam'a değil, tek tıkla Eindhoven, Rotterdam, Düsseldorf ve Brüksel'e de bak. Aynı tarihte farklı havayolları yüzünden fiyat uçurumu olabiliyor.",
          "Check Amsterdam alongside Eindhoven, Rotterdam, Düsseldorf and Brussels — different airlines dominate each airport on the exact same travel dates.",
        ),
      },
      {
        heading: l("3. Boek schoolvakanties vroeg, stedentrips 4–8 weken vooraf", "3. Okul tatillerini erken, şehir turlarını 4–8 hafta önce al", "3. Book school holidays early, city breaks 4–8 weeks ahead"),
        body: l(
          "Voor de zomervakantie, meivakantie en kerstvakantie worden vluchten zelden op het laatste moment goedkoper omdat de vraag vaststaat. Voor losse stedentrips naar Barcelona, Rome of Lissabon buiten de vakanties vind je de scherpste deals meestal 4 tot 8 weken voor vertrek.",
          "Yaz tatili, meivakantie ve Noel dönemlerinde talep sabit olduğu için son dakika indirimi nadirdir; 3–6 ay önceden almak kazandırır. Tatil dışı Barcelona, Roma veya Lizbon kaçamaklarında ise en iyi fiyatlar genelde 4–8 hafta önce çıkar.",
          "Summer, May and Christmas holiday seats rarely drop last minute — book 3–6 months ahead. Off-peak city trips to Barcelona, Rome or Lisbon usually hit their sweet spot 4–8 weeks out.",
        ),
      },
      {
        heading: l("4. Laat de beste deals naar jou komen", "4. Fırsatları tek tek arama, cebine gelsin", "4. Let the best deals come to you"),
        body: l(
          "Heb je flexibele reisplannen? Volg ons gratis Telegram-kanaal @vluchtdealnl: we delen elke avond één echte laaggeprijsde retourdeal vanaf Nederland en de grensluchthavens.",
          "Tarihin esnekse ücretsiz @vluchtdealnl Telegram kanalımıza katıl: her akşam Hollanda ve sınır havalimanlarından gerçek en ucuz 1 fırsatı paylaşıyoruz.",
          "Flexible on destination or dates? Join our free Telegram channel @vluchtdealnl for one genuine low-fare return deal from the Netherlands every evening.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Helpt incognitomodus om goedkopere vliegtickets te vinden?", "Gizli sekme (incognito) biletleri ucuzlatır mı?", "Does incognito mode make flight tickets cheaper?"),
        a: l(
          "Nee, luchtvaartmaatschappijen werken met boekingsklassen op basis van resterende stoelen en vraag — niet op basis van jouw browsercookies. Prijzen veranderen wanneer de goedkoopste stoelen uitverkocht raken.",
          "Hayır; havayolları fiyatları tarayıcı çerezine göre değil, uçaktaki kalan koltuk sınıflarına ve anlık talebe göre belirler.",
          "No — airlines price seats by fare bucket and remaining availability, not your browser cookies. Prices rise when lower fare classes sell out.",
        ),
      },
      {
        q: l("Zijn last minute vliegtickets altijd het goedkoopst?", "Son dakika biletleri her zaman daha mı ucuzdur?", "Are last-minute flights always cheapest?"),
        a: l(
          "Bij lijnvluchten (KLM, Transavia, Ryanair, Pegasus) worden de laatste stoelen meestal juist duurder. Alleen bij losse charterstoelen buiten de schoolvakanties komen soms last minute koopjes voorbij.",
          "Tarifeli uçuşlarda (KLM, Transavia, Ryanair, Pegasus) son kalan koltuklar genelde daha pahalı olur. Son dakika fırsatları yalnızca tatil dışı dönemlerde bazı charter seferlerde görülür.",
          "On scheduled airlines (KLM, Transavia, Ryanair, Pegasus), the final seats are usually the priciest. Genuine last-minute bargains mainly appear off-peak.",
        ),
      },
    ],
  },

  {
    slug: "vlucht-vertraagd-vergoeding",
    badge: l("Vlucht vertraagd?", "Rötar Tazminatı", "Flight Delay Rights", "Flugverspätung"),
    metaTitle: l(
      "Vlucht vertraagd of geannuleerd? EU-vergoeding tot €600 (EG 261/2004)",
      "Uçuş rötarı ve iptali tazminatı — AB 261/2004 kapsamında €600'ya kadar hakların",
      "Flight delayed or cancelled? EU 261/2004 compensation up to €600",
      "Flug verspätet oder annulliert? EU-Entschädigung bis 600 € (EG 261/2004)",
    ),
    metaDescription: l(
      "Wanneer heb je recht op €250, €400 of €600 vergoeding bij een vertraagde of geannuleerde vlucht vanaf Nederland? Overzichtelijk uitgelegd volgens EU-verordening 261/2004.",
      "Hollanda veya AB çıkışlı uçuşlarda 3+ saat rötar ya da iptalde €250, €400 veya €600 yasal tazminat haklarını (AB 261/2004) adım adım öğren.",
      "Find out when you can claim €250, €400 or €600 statutory EU 261/2004 compensation for delayed or cancelled flights from the Netherlands.",
      "Wann stehen dir 250 €, 400 € oder 600 € Entschädigung bei Flugverspätung oder Annullierung zu? Verständlich erklärt nach EG 261/2004.",
    ),
    h1: l(
      "Vlucht vertraagd of geannuleerd? Jouw rechten op vergoeding tot €600",
      "Uçuşun rötar mı yaptı veya iptal mi oldu? €600'ya kadar tazminat hakların",
      "Flight delayed or cancelled? Your EU 261/2004 right to up to €600",
      "Flug verspätet oder annulliert? Deine Rechte auf bis zu 600 €",
    ),
    lead: l(
      "Vertrekt je vlucht vanaf een EU-luchthaven (zoals Schiphol, Eindhoven of Rotterdam) of vlieg je met een Europese maatschappij naar de EU? Bij 3 uur of meer aankomstvertraging of een last-minute annulering heb je volgens EU-verordening EG 261/2004 vaak recht op een vaste wettelijke vergoeding.",
      "AB içi bir havalimanından (Schiphol, Eindhoven, Rotterdam vb.) kalkıyorsan veya AB havayoluyla dönüyorsan, varışta 3 saat ve üzeri rötar ya da son dakika iptalinde AB 261/2004 yönetmeliği gereği sabit yasal tazminat hakkın doğabilir.",
      "Departing from an EU airport (such as Schiphol, Eindhoven or Rotterdam) or flying to the EU on an EU carrier? Under Regulation (EC) 261/2004, arrival delays of 3+ hours or short-notice cancellations often entitle you to fixed statutory compensation.",
      "Bei Abflug in der EU oder Rückflug mit einer EU-Airline stehen dir laut Verordnung (EG) 261/2004 ab 3 Stunden Verspätung oft feste Ausgleichszahlungen zu.",
    ),
    updatedAt: "2026-12-06",
    table: {
      headers: [
        l("Vluchtafstand", "Uçuş mesafesi", "Flight distance", "Flugdistanz"),
        l("Wettelijke vergoeding (EG 261)", "Yasal tazminat (AB 261)", "Statutory compensation (EU 261)", "Gesetzliche Entschädigung"),
        l("Voorbeeldroutes vanaf NL", "Hollanda'dan örnek rotalar", "Example routes from NL", "Beispielstrecken ab NL"),
      ],
      rows: [
        [
          l("Tot 1.500 km", "1.500 km'ye kadar", "Up to 1,500 km", "Bis 1.500 km"),
          l("€250 per passagier", "Yolcu başı €250", "€250 per passenger", "250 € pro Passagier"),
          l("Londen, Barcelona, Rome, Milaan, Praag", "Londra, Barselona, Roma, Milano, Prag", "London, Barcelona, Rome, Milan, Prague", "London, Barcelona, Rom, Mailand, Prag"),
        ],
        [
          l("1.500 – 3.500 km (en binnen EU >1.500 km)", "1.500 – 3.500 km arası", "1,500 – 3,500 km (and intra-EU >1,500 km)", "1.500 – 3.500 km"),
          l("€400 per passagier", "Yolcu başı €400", "€400 per passenger", "400 € pro Passagier"),
          l("Istanbul, Antalya, Izmir, Kayseri, Faro, Lissabon, Athene, Marrakech", "İstanbul, Antalya, İzmir, Kayseri, Faro, Lizbon, Atina, Marakeş", "Istanbul, Antalya, Izmir, Kayseri, Faro, Lisbon, Athens, Marrakech", "Istanbul, Antalya, Izmir, Faro, Lissabon, Athen, Marrakesch"),
        ],
        [
          l("Meer dan 3.500 km (buiten EU)", "3.500 km üzeri (AB dışı)", "Over 3,500 km (non-EU)", "Über 3.500 km (Nicht-EU)"),
          l("€600 per passagier", "Yolcu başı €600", "€600 per passenger", "600 € pro Passagier"),
          l("Curaçao, New York, Dubai", "Curaçao, New York, Dubai", "Curaçao, New York, Dubai", "Curaçao, New York, Dubai"),
        ],
      ],
      footnote: l(
        "Bedragen zijn wettelijk vastgesteld in EU-verordening (EG) nr. 261/2004. Bij buitengewone omstandigheden (zoals extreem weer of luchtverkeersleiding-stakingen) vervalt de financiële vergoeding, maar blijft de zorgplicht (eten, drinken, hotel) wel gelden.",
        "Tutarlar AB (EG) 261/2004 Yönetmeliği ile yasal olarak sabittir. Olağanüstü hallerde (şiddetli fırtına, hava trafik grevi vb.) nakit tazminat doğmaz ancak yemek/konaklama bakım yükümlülüğü devam eder.",
        "Amounts are fixed by EU Regulation (EC) No 261/2004. Extraordinary circumstances (severe weather, ATC strikes) exempt cash payouts, though care rights (meals, hotel) still apply.",
        "Beträge gemäß Verordnung (EG) Nr. 261/2004. Bei außergewöhnlichen Umständen entfällt die Geldentschädigung, Betreuungsleistungen gelten jedoch weiterhin.",
      ),
    },
    sections: [
      {
        heading: l("1. Wanneer heb je wel en geen recht op vergoeding?", "1. Ne zaman hak kazanırsın, ne zaman kazanmazsın?", "1. When are you eligible — and when not?"),
        body: l(
          "De oorzaak van de vertraging of annulering moet binnen de verantwoordelijkheid van de luchtvaartmaatschappij liggen (bijvoorbeeld een technisch defect, personeelstekort of eigen staking).",
          "Rötar veya iptalin sebebi havayolunun kendi sorumluluk alanında olmalıdır (örneğin teknik arıza, ekip eksikliği veya kendi personel grevi).",
          "The disruption must fall within the airline's responsibility (such as technical faults, crew shortages or airline staff strikes).",
        ),
        bullets: [
          l("Wel recht: 3+ uur later geland op eindbestemming, geannuleerd minder dan 14 dagen voor vertrek, of instapweigering door overboeking.", "Hak var: varışta 3+ saat gecikme, uçuşa 14 günden az kala iptal veya fazla bilet satışı (overbooking).", "Eligible: 3+ hour arrival delay, cancellation <14 days before departure, or denied boarding due to overbooking."),
          l("Geen vergoeding (wel zorgplicht): noodweer, politieke onrust, veiligheidsrisico's of een staking van de luchtverkeersleiding.", "Nakit tazminat yok (bakım hakkı var): ağır hava koşulları, güvenlik riski veya hava trafik kontrol grevi.", "Exempt (care rights still apply): extreme weather, security risks or air traffic control strikes."),
        ],
      },
      {
        heading: l("2. Bewaar deze 3 bewijzen direct op het vliegveld", "2. Havalimanında bu 3 belgeyi mutlaka sakla", "2. Save these 3 pieces of evidence at the airport"),
        body: l(
          "Of je de claim zelf rechtstreeks bij de maatschappij indient of via een gespecialiseerde claimservice werkt, met compleet bewijs gaat de afhandeling veel sneller.",
          "Başvurunu ister doğrudan havayoluna ister bir tazminat hizmetine yap; belgelerin tam olursa süreç çok daha hızlı sonuçlanır.",
          "Whether you claim directly with the airline or use a specialist claim partner, solid evidence speeds up approval.",
        ),
        bullets: [
          l("Boardingpass en boekingsbevestiging (PDF of screenshot).", "Biniş kartı ve rezervasyon onayı (PDF veya ekran görüntüsü).", "Boarding pass and booking confirmation (PDF or screenshot)."),
          l("Foto van het vertrek-/aankomstbord met de vertraagde tijd of e-mail/sms van de airline.", "Rötarı gösteren ekran fotoğrafı veya havayolunun gönderdiği e-posta/SMS.", "Photo of the departure/arrival board or the airline's delay email/SMS."),
          l("Bonnetjes van redelijke kosten voor eten, drinken en eventueel extra hotel of taxi.", "Makul yemek, içecek ve gerekirse ekstra otel/taksi fişleri.", "Receipts for reasonable meals, refreshments and any extra hotel or taxi."),
        ],
      },
      {
        heading: l("3. Zelf claimen of uitbesteden?", "3. Kendin mi başvurmalı yoksa uzman servise mi?", "3. Claim directly or use a claim service?"),
        body: l(
          "Je kunt altijd eerst gratis rechtstreeks via het klachtenformulier van de luchtvaartmaatschappij claimen — dan houd je 100% van het bedrag. Wijst de airline onterecht af of reageert ze niet, dan kun je een no-cure-no-pay claimservice inschakelen (die meestal een percentage inhoudt bij succes).",
          "Önce havayolunun kendi formundan ücretsiz başvurabilirsin; onaylanırsa tutarın %100'ü sende kalır. Havayolu haksız yere reddeder veya yanıt vermezse başarıya bağlı komisyonla çalışan (no-cure-no-pay) bir uzman servise devredebilirsin.",
          "You can always submit a free claim directly via the airline's website first to keep 100%. If the airline rejects or ignores a valid claim, a no-win-no-fee claim service can pursue it on your behalf.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Geldt EU-vergoeding ook voor vluchten naar Turkije (zoals Istanbul of Antalya)?", "AB tazminatı Türkiye uçuşlarında (İstanbul, Antalya) da geçerli mi?", "Does EU 261 apply to flights to Turkey (Istanbul, Antalya)?"),
        a: l(
          "Ja, voor elke vlucht die vertrekt vanaf een EU-luchthaven (zoals Amsterdam, Eindhoven, Rotterdam, Düsseldorf of Brussel) geldt EG 261/2004 — ongeacht of je met KLM, Transavia, Corendon, Turkish Airlines, Pegasus of SunExpress vliegt. Voor de terugvlucht vanuit Turkije geldt EG 261 alleen bij een EU-luchtvaartmaatschappij (zoals KLM, Transavia of Corendon Dutch Airlines).",
          "Evet; Amsterdam, Eindhoven, Rotterdam, Düsseldorf veya Brüksel gibi bir AB havalimanından kalkan tüm uçuşlarda havayolundan bağımsız olarak AB 261/2004 geçerlidir. Türkiye'den dönüşte ise yalnızca AB tescilli havayollarında (KLM, Transavia, Corendon Dutch Airlines vb.) AB 261 geçerlidir.",
          "Yes — any flight departing an EU airport (Amsterdam, Eindhoven, Rotterdam, Düsseldorf, Brussels) is covered regardless of airline. On the return from Turkey, EU 261 applies if operated by an EU-licensed carrier.",
        ),
      },
      {
        q: l("Hoe lang na mijn vlucht kan ik nog een claim indienen?", "Uçuştan ne kadar süre sonra tazminat başvurusu yapabilirim?", "How long after a flight can I still submit a claim?"),
        a: l(
          "In Nederland geldt voor vluchtclaims doorgaans een verjaringstermijn van 2 jaar na de vluchtdatum (in Duitsland 3 jaar en in België 1 jaar).",
          "Hollanda'da uçuş tazminatı taleplerinde zaman aşımı genellikle uçuş tarihinden itibaren 2 yıldır (Almanya'da 3 yıl, Belçika'da 1 yıl).",
          "In the Netherlands, the limitation period for flight compensation claims is generally 2 years from the flight date (3 years in Germany, 1 year in Belgium).",
        ),
      },
    ],
  },
  {
    slug: "esim-buiten-de-eu",
    badge: l("eSIM buiten de EU", "Yurt Dışı eSIM Rehberi", "Travel eSIM Guide", "Reise-eSIM Ratgeber"),
    metaTitle: l(
      "eSIM buiten de EU: mobiel internet in Turkije, Marokko, Dubai & Curaçao",
      "AB dışı eSIM rehberi: Türkiye, Fas, Dubai ve Curaçao'da internet",
      "Travel eSIM outside the EU: mobile data in Turkey, Morocco, Dubai & Curaçao",
      "Reise-eSIM außerhalb der EU: Internet in der Türkei, Marokko & Dubai",
    ),
    metaDescription: l(
      "Waar geldt je Nederlandse bundel niet gratis? Zo voorkom je hoge roamingkosten in Turkije, Marokko, Dubai, Curaçao en de VS met een reis-eSIM — inclusief installatietips.",
      "Hollanda hattının ücretsiz roaming kapsamı dışındaki ülkelerde (Türkiye, Fas, Dubai, Curaçao, ABD) yüksek fatura ödemeden eSIM kurulum ve kullanım rehberi.",
      "Avoid roaming bill shock outside the EU/EEA (Turkey, Morocco, Dubai, Curaçao, USA) using a travel eSIM alongside your regular SIM.",
      "So vermeidest du Roamingkosten außerhalb der EU (Türkei, Marokko, Dubai, USA) mit einer Reise-eSIM.",
    ),
    h1: l(
      "eSIM buiten de EU: zo voorkom je hoge roamingkosten",
      "AB dışında eSIM kullanımı: yüksek roaming faturasından kaçınma rehberi",
      "Travel eSIM outside the EU: avoid roaming fees on your trip",
      "Reise-eSIM außerhalb der EU: so vermeidest du Roamingkosten",
    ),
    lead: l(
      "Binnen de EU/EER (zoals Spanje, Italië, Griekenland en Portugal) gebruik je je Nederlandse databundel gewoon gratis. Maar zodra je vliegt naar Turkije, Marokko, Dubai, Curaçao, de VS of Zwitserland (bij sommige providers) kunnen buiten-de-bundel kosten razendsnel oplopen. Met een eSIM ben je direct na landing online zonder je Nederlandse simkaart te wisselen.",
      "AB/AEA içinde (İspanya, İtalya, Yunanistan, Portekiz gibi) Hollanda internet paketin ücretsiz çalışır. Ancak Türkiye, Fas, Dubai, Curaçao veya ABD'ye uçtuğunda roaming ücretleri çok hızlı kabarabilir. eSIM ile Hollanda hattını çıkarmadan uçağın indiği anda internete bağlanabilirsin.",
      "Inside the EU/EEA (Spain, Italy, Greece, Portugal) your Dutch mobile plan works at no extra cost. Outside the EU — in Turkey, Morocco, Dubai, Curaçao or the US — roaming fees add up fast. A travel eSIM gets you online right after landing while keeping your normal number active.",
      "Innerhalb der EU/EWR gilt dein Tarif kostenlos. Außerhalb der EU (Türkei, Marokko, Dubai, USA) schützt eine Reise-eSIM vor hohen Roamingkosten.",
    ),
    updatedAt: "2026-12-06",
    table: {
      headers: [
        l("Bestemming", "Destinasyon", "Destination", "Reiseziel"),
        l("EU-roaming inbegrepen?", "AB roaming dahil mi?", "EU roaming included?", "EU-Roaming inklusive?"),
        l("Advies voor internet", "İnternet önerisi", "Best data approach", "Empfehlung"),
      ],
      rows: [
        [
          l("Spanje, Italië, Griekenland, Portugal, Frankrijk", "İspanya, İtalya, Yunanistan, Portekiz, Fransa", "Spain, Italy, Greece, Portugal, France"),
          l("Ja (gratis via NL bundel)", "Evet (NL paketin ücretsiz)", "Yes (free on EU plans)"),
          l("Geen eSIM nodig; gebruik gewoon je eigen bundel.", "eSIM gerekmez; kendi paketini kullan.", "No eSIM needed; use your normal EU allowance."),
        ],
        [
          l("Turkije (Istanbul, Antalya, Izmir)", "Türkiye (İstanbul, Antalya, İzmir)", "Turkey (Istanbul, Antalya, Izmir)"),
          l("Nee (buiten EU)", "Hayır (AB dışı)", "No (non-EU)"),
          l("Installeer thuis alvast een Turkije-eSIM vóór vertrek.", "Yola çıkmadan evde Türkiye eSIM paketini kur.", "Install a Turkey eSIM on Wi-Fi before departure."),
        ],
        [
          l("Marokko (Marrakech, Tanger, Nador)", "Fas (Marakeş, Tanger, Nador)", "Morocco (Marrakech, Tangier, Nador)"),
          l("Nee (buiten EU)", "Hayır (AB dışı)", "No (non-EU)"),
          l("eSIM werkt direct op luchthaven voor taxi & navigatie.", "Havalimanında taksi ve harita için anında çalışır.", "Travel eSIM works on arrival for maps & transfers."),
        ],
        [
          l("Dubai (VAE), Curaçao & Verenigde Staten", "Dubai (BAE), Curaçao ve ABD", "Dubai (UAE), Curaçao & USA"),
          l("Nee (buiten EU)", "Hayır (AB dışı)", "No (non-EU)"),
          l("Zet NL-dataroaming uit en schakel over op reis-eSIM.", "NL veri dolaşımını kapat, seyahat eSIM'ini aç.", "Disable home data roaming and route data via eSIM."),
        ],
      ],
      footnote: l(
        "Let op: in het Verenigd Koninkrijk en Zwitserland verschilt gratis roaming per Nederlandse provider — check vooraf je contract.",
        "Not: Birleşik Krallık ve İsviçre'de ücretsiz roaming operatöre göre değişir; uçmadan önce kendi operatörünü kontrol et.",
        "Note: UK and Switzerland roaming rules vary by carrier — always verify with your mobile provider.",
      ),
    },
    sections: [
      {
        heading: l("1. Installeer je eSIM thuis op wifi (niet pas op de luchthaven)", "1. eSIM'i havalimanında değil, evdeki Wi-Fi'da kur", "1. Install on home Wi-Fi before you fly"),
        body: l(
          "Het activeren van een eSIM vereist een stabiele internetverbinding. Door de QR-code thuis al te scannen staat het profiel klaar op je telefoon; de geldigheidsduur start bij de meeste bundels pas zodra je op bestemming verbinding maakt met een lokaal netwerk.",
          "eSIM profilini telefona eklemek için stabil internet gerekir. QR kodu evde tarayıp profili hazır beklet; çoğu pakette gün sayacı ancak varış ülkesinde şebekeye bağlandığında başlar.",
          "Installing an eSIM requires a stable internet connection. Scan the QR code at home on Wi-Fi — most plans only start counting days once your phone connects at your destination.",
        ),
      },
      {
        heading: l("2. Houd je Nederlandse nummer bereikbaar voor WhatsApp & bank-sms", "2. WhatsApp ve banka SMS'i için ana hattın açık kalsın", "2. Keep your home number active for WhatsApp & bank SMS"),
        body: l(
          "Op iPhone en recente Android-toestellen kun je twee lijnen tegelijk actief houden. Zet 'Mobiele data' op je reis-eSIM en schakel 'Dataroaming' voor je Nederlandse simkaart uit — zo betaal je geen cent roaming maar blijven WhatsApp en inkomende sms-codes gewoon werken.",
          "iPhone ve güncel Android telefonlarda iki hat aynı anda çalışır. 'Hücresel Veri'yi seyahat eSIM'ine verip Hollanda hattında 'Veri Dolaşımı'nı kapat; böylece roaming ödemeden WhatsApp ve banka SMS'lerini kullanmaya devam edersin.",
          "Modern iOS and Android phones run dual-SIM cleanly: set Mobile Data to your travel eSIM and toggle Data Roaming OFF on your home SIM so WhatsApp and verification texts keep working without charges.",
        ),
        bullets: [
          l("Controleer vooraf of je telefoon eSIM ondersteunt én simlockvrij is.", "Telefonunun eSIM desteklediğini ve sim kilitli olmadığını önceden kontrol et.", "Check beforehand that your phone supports eSIM and is carrier-unlocked."),
          l("Zet 'Sta schakelen tussen mobiele data toe' uit zodat je telefoon nooit stiekem op je NL-sim terugvalt.", "'Hücresel veri geçişine izin ver' ayarını kapat ki telefon yanlışlıkla ana hattan veri harcamasın.", "Turn off 'Allow Cellular Data Switching' so your phone never falls back to home roaming."),
        ],
      },
      {
        heading: l("3. Hoeveel GB heb je gemiddeld nodig?", "3. Kaç GB internet paketi yeterli olur?", "3. How much data do you actually need?"),
        body: l(
          "Voor navigatie (Google Maps), WhatsApp, taxi-apps en af en toe een foto delen is 3 tot 5 GB voor een week meestal ruim voldoende. Stream je onderweg veel video's of werk je via hotspot, kies dan liever 10 GB of een regionale bundel.",
          "Harita, WhatsApp, taksi uygulaması ve fotoğraf paylaşımı için 1 haftalık tatilde 3–5 GB genelde fazlasıyla yeter. Video izliyor veya hotspot ile çalışıyorsan 10 GB'lık paket daha rahat olur.",
          "For Google Maps, WhatsApp, ride-hailing and light browsing, 3–5 GB easily covers a week. If you stream video or tether a laptop, pick 10 GB or more.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Werkt een eSIM direct zodra het vliegtuig landt?", "Uçak iner inmez eSIM hemen çalışır mı?", "Does a travel eSIM work immediately after landing?"),
        a: l(
          "Ja, mits je de eSIM thuis al hebt geïnstalleerd. Zet bij aankomst de vliegtuigmodus uit, schakel de eSIM-lijn in met dataroaming AAN voor die eSIM, en binnen 1 tot 2 minuten heb je 4G/5G.",
          "Evet, evde kurulumu yaptıysan uçaktan inince uçak modunu kapatıp eSIM hattında veri dolaşımını açman yeterli; 1–2 dakika içinde 4G/5G bağlanır.",
          "Yes — once installed before departure, simply turn off airplane mode on arrival and enable data roaming on the travel eSIM line to connect within a minute or two.",
        ),
      },
      {
        q: l("Verandert mijn WhatsApp-nummer als ik een reis-eSIM gebruik?", "Seyahat eSIM'i kullanınca WhatsApp numaram değişir mi?", "Will my WhatsApp number change with a travel eSIM?"),
        a: l(
          "Nee. WhatsApp blijft gekoppeld aan je bestaande Nederlandse nummer — je hoeft niets opnieuw in te stellen en al je chats blijven intact.",
          "Hayır. WhatsApp mevcut numarana bağlı kalır; hiçbir şey değiştirmen gerekmez ve tüm sohbetlerin aynen durur.",
          "No. WhatsApp stays tied to your existing phone number and all chats remain untouched.",
        ),
      },
    ],
  },
  {
    slug: "parkeren-luchthaven-nederland",
    badge: l("Parkeren luchthaven", "Havalimanı Otopark", "Airport Parking Guide", "Flughafen-Parken"),
    metaTitle: l(
      "Parkeren op Schiphol, Eindhoven & Rotterdam: slim kiezen en besparen",
      "Schiphol, Eindhoven ve Rotterdam havalimanlarında otopark rehberi",
      "Parking at Schiphol, Eindhoven & Rotterdam Airport: how to save",
      "Parken am Flughafen Schiphol, Eindhoven & Rotterdam: Spartipps",
    ),
    metaDescription: l(
      "Vergelijk officieel parkeren, shuttle-parkeren, valet en de trein bij Schiphol, Eindhoven, Rotterdam en Düsseldorf. Praktische tips om niet te veel te betalen voor je vakantieparkeerplaats.",
      "Schiphol, Eindhoven, Rotterdam ve Düsseldorf havalimanlarında resmi otopark, shuttle, vale ve tren seçeneklerini karşılaştır; tatilde otoparka fazla ödeme yapma.",
      "Compare official terminal parking, shuttle lots, valet and train access at Schiphol, Eindhoven, Rotterdam and Düsseldorf airports.",
      "Vergleiche offizielles Parken, Shuttle-Parkplätze, Valet und Bahn bei Schiphol, Eindhoven, Rotterdam und Düsseldorf.",
    ),
    h1: l(
      "Parkeren bij Schiphol, Eindhoven & Rotterdam: zo kies je slim",
      "Schiphol, Eindhoven ve Rotterdam havalimanlarında otopark seçimi",
      "Airport parking in the Netherlands: Schiphol, Eindhoven & Rotterdam",
      "Parken an niederländischen Flughäfen: Schiphol, Eindhoven & Rotterdam",
    ),
    lead: l(
      "Een goedkoop vliegticket verliest snel zijn voordeel als je op het laatste moment de hoofdprijs betaalt voor lang parkeren. Met de juiste parkeervorm — of door vooraf online te reserveren — bespaar je vaak tientallen euro's én stress op de vertrekdag.",
      "Ucuz bulduğun uçak biletinin avantajı, son dakika yüksek otopark ücretiyle kolayca eriyebilir. Doğru otopark türünü seçip önceden online rezervasyon yaparak hem para hem zaman kazanabilirsin.",
      "A great flight deal can be wiped out by last-minute drive-up parking fees. Choosing the right parking tier — and booking online ahead of time — saves both money and departure-day stress.",
      "Ein günstiger Flug verliert seinen Vorteil bei teurem Last-Minute-Parken. Früh online buchen spart Geld und Stress.",
    ),
    updatedAt: "2026-12-06",
    table: {
      headers: [
        l("Parkeervorm", "Otopark türü", "Parking type", "Parkart"),
        l("Loop- of reistijd", "Terminal süresi", "Time to terminal", "Weg zum Terminal"),
        l("Beste keuze voor", "En uygun kullanım", "Best suited for", "Am besten für"),
      ],
      rows: [
        [
          l("Officieel kort / loopafstand (bijv. P1)", "Resmi yürüme mesafesi (ör. P1)", "Official walk-to-terminal"),
          l("2 – 7 min lopen", "2 – 7 dk yürüyüş", "2 – 7 min walk"),
          l("Korte stedentrip (2–4 dagen) of vroege zakelijke vlucht", "Kısa şehir gezisi (2–4 gün) veya iş seyahati", "Short city breaks (2–4 days) or business trips"),
        ],
        [
          l("Officieel lang parkeren + shuttle (bijv. P3)", "Resmi uzun süreli + servis (ör. P3)", "Official long-stay + shuttle"),
          l("5 – 10 min gratis bus", "5 – 10 dk ücretsiz servis", "5 – 10 min free shuttle"),
          l("Gezinsvakantie van 1 tot 3 weken met koffers", "Valizli 1–3 haftalık aile tatilleri", "1–3 week family holidays with luggage"),
        ],
        [
          l("Onafhankelijke shuttle-aanbieder (omgeving)", "Havalimanı çevresi özel shuttle", "Off-airport shuttle parking"),
          l("8 – 15 min shuttle", "8 – 15 dk servis", "8 – 15 min shuttle"),
          l("Budgetbewuste reizigers die vroeg boeken", "Erken rezervasyon yapan bütçe odaklı yolcular", "Budget travelers booking in advance"),
        ],
        [
          l("Trein / openbaar vervoer", "Tren / toplu taşıma", "Train / public transit"),
          l("Direct onder Schiphol Plaza", "Schiphol terminali altında", "Direct into Schiphol terminal"),
          l("Solo of met z'n tweeën bij normale vertrektijden", "Normal saatlerde 1–2 kişilik seyahatler", "Solo or couples on daytime departures"),
        ],
      ],
    },
    sections: [
      {
        heading: l("1. Reserveer altijd vooraf online — nooit op de bonnefooi", "1. Otoparkı mutlaka önceden online ayırt", "1. Always pre-book online"),
        body: l(
          "Zowel op Schiphol als op Eindhoven, Rotterdam en Düsseldorf liggen de ter-plekke-tarieven zonder reservering aanzienlijk hoger dan online voorboekprijzen. Tijdens schoolvakanties (meivakantie en zomervakantie) raken de goedkoopste lang-parkeerterreinen weken vooraf vol.",
          "Schiphol, Eindhoven, Rotterdam ve Düsseldorf'un hepsinde kapıda ödenen fiyatlar online ön rezervasyondan belirgin şekilde yüksektir. Okul tatillerinde en ucuz uzun süreli alanlar haftalar önceden dolar.",
          "Drive-up rates at Schiphol, Eindhoven, Rotterdam and Düsseldorf are substantially higher than pre-booked online rates — and budget long-stay lots regularly sell out during Dutch school holidays.",
        ),
      },
      {
        heading: l("2. Let op bij valet-parkeren", "2. Vale otopark seçerken bunlara dikkat et", "2. What to check before choosing valet parking"),
        body: l(
          "Valet klinkt handig omdat je voor de vertrekhal uitstapt, maar kies alleen partijen met officiële vergunning of transparante klantreviews. Maak bij overdracht altijd foto's van je kilometerstand en de buitenkant van de auto.",
          "Vale hizmeti kapıda teslim kolaylığı sunar ama mutlaka şeffaf yorumlara ve yetkiye sahip firmaları seç. Anahtarı teslim ederken kilometre ekranının ve aracın dört köşesinin fotoğrafını çek.",
          "Valet parking is convenient at the terminal curb, but stick to reputable operators with clear reviews and photograph your odometer and exterior condition at handover.",
        ),
      },
      {
        heading: l("3. Reken bij Eindhoven & Düsseldorf de totaalkosten door", "3. Eindhoven ve Düsseldorf için toplam maliyeti hesapla", "3. Factor parking into airport comparisons"),
        body: l(
          "Vlieg je met een gezin van vier personen? Vergelijk dan niet alleen het vliegticket, maar tel brandstof én 14 dagen parkeren erbij op. Op regionale luchthavens zoals Eindhoven, Rotterdam en Düsseldorf valt lang parkeren vaak voordeliger uit dan op Schiphol — en sta je veel sneller bij de gate.",
          "4 kişilik bir aileyle uçarken sadece bilet fiyatını değil, yakıt + 14 günlük otopark toplamını da hesaba kat. Eindhoven, Rotterdam ve Düsseldorf'ta uzun süreli otopark çoğu zaman Schiphol'den daha ekonomik olur ve terminale geçiş çok daha hızlıdır.",
          "When flying as a family of four, compare ticket price + fuel + parking together. Regional hubs like Eindhoven, Rotterdam and Düsseldorf often offer cheaper long-stay parking and much shorter walks to the gate.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Wanneer kan ik het beste mijn parkeerplaats boeken?", "Havalimanı otoparkını ne kadar önceden ayırtmalıyım?", "How early should I book airport parking?"),
        a: l(
          "Zodra je vliegticket vaststaat — idealiter 4 tot 8 weken voor vertrek, en voor de zomervakantie of meivakantie nog eerder. De meeste aanbieders bieden kosteloos annuleren tot 24 uur voor aankomst.",
          "Uçak biletini aldığın anda — ideal olarak uçuştan 4–8 hafta önce (yaz ve Mayıs tatilinde daha da erken). Çoğu otopark varıştan 24 saat öncesine kadar ücretsiz iptal imkânı sunar.",
          "As soon as your flight is booked — ideally 4–8 weeks ahead, and earlier for school holidays. Most operators allow free cancellation up to 24 hours before arrival.",
        ),
      },
      {
        q: l("Is de trein naar Schiphol goedkoper dan parkeren?", "Schiphol'e tren otoparktan daha mı ucuz?", "Is taking the train to Schiphol cheaper than parking?"),
        a: l(
          "Reis je alleen of met z'n tweeën overdag? Dan is de trein vaak voordeliger. Reis je met een gezin van 3–5 personen of vertrek je vóór 06:30 uur, dan is vooraf geboekt lang parkeren meestal zowel goedkoper als praktischer.",
          "Tek veya iki kişi gündüz uçuyorsan tren genelde daha ucuzdur. 3–5 kişilik aileyle veya sabah 06:30 öncesi erken uçuşta önceden ayırtılmış uzun süreli otopark çoğu zaman hem daha ekonomik hem daha rahattır.",
          "For 1–2 daytime travelers, the train usually wins. For families of 3–5 or pre-06:30 departures, pre-booked long-stay parking is typically cheaper and far easier.",
        ),
      },
    ],
  },
  {
    slug: "beste-reistijd-turkije-spanje-griekenland",
    badge: l("Beste reistijd zon", "En İyi Seyahat Dönemi", "Best Time to Visit", "Beste Reisezeit"),
    metaTitle: l(
      "Beste reistijd Turkije, Spanje & Griekenland: zon, zee én lage ticketprijzen",
      "Türkiye, İspanya ve Yunanistan için en iyi seyahat zamanı ve ucuz aylar",
      "Best time to fly to Turkey, Spain & Greece: weather + cheapest months",
      "Beste Reisezeit Türkei, Spanien & Griechenland: Wetter & günstige Flüge",
    ),
    metaDescription: l(
      "Wanneer zijn vliegtickets naar Turkije, Spanje en Griekenland het goedkoopst mét aangenaam strandweer? Ontdek de ideale schouderseizoenen per maand vanaf Nederland.",
      "Türkiye, İspanya ve Yunanistan'da hem deniz/hava güzel hem de uçak biletlerinin en uygun olduğu aylar hangileri? Hollanda çıkışlı sezon rehberi.",
      "Discover the sweet-spot months to fly from the Netherlands to Turkey, Spain and Greece for warm weather without peak summer flight prices.",
      "Wann sind Flüge in die Türkei, nach Spanien und Griechenland günstig bei gleichzeitig tollem Wetter?",
    ),
    h1: l(
      "Beste reistijd voor Turkije, Spanje & Griekenland (weer + prijs)",
      "Türkiye, İspanya ve Yunanistan için en iyi dönem (hava + bilet fiyatı)",
      "Best time to visit Turkey, Spain & Greece: balancing weather and fare price",
      "Beste Reisezeit für Türkei, Spanien & Griechenland (Wetter + Preis)",
    ),
    lead: l(
      "Wie niet gebonden is aan de bouwvak of zomervakantie kan voor de helft van de prijs vliegen én aangenamere temperaturen meepakken. Hier zie je per maand wanneer weer, drukte en ticketprijzen het beste in balans zijn.",
      "Okul tatiline bağlı değilsen yaz zirvesinin yarı fiyatına uçup çok daha keyifli bir havada tatil yapabilirsin. Aşağıda Türkiye, İspanya ve Yunanistan için ay ay hava–fiyat dengesini özetledik.",
      "If you aren't tied to peak July–August school holidays, shoulder months deliver warm sea temperatures, smaller crowds and dramatically lower return fares from Dutch airports.",
      "Wer außerhalb der Schulferien reist, genießt warmes Wetter, weniger Trubel und deutlich günstigere Flugpreise.",
    ),
    updatedAt: "2026-12-06",
    table: {
      headers: [
        l("Periode", "Dönem", "Season", "Zeitraum"),
        l("Turkije (Antalya / Izmir)", "Türkiye (Antalya / İzmir)", "Turkey (Antalya / Izmir)"),
        l("Spanje (Málaga / Mallorca)", "İspanya (Málaga / Mallorca)", "Spain (Málaga / Mallorca)"),
        l("Griekenland (Kreta / Rhodos)", "Yunanistan (Girit / Rodos)", "Greece (Crete / Rhodes)"),
      ],
      rows: [
        [
          l("April – juni (voorseizoen)", "Nisan – Haziran (ön sezon)", "April – June (spring)"),
          l("22–30 °C · Topprijs buiten meivakantie", "22–30 °C · Mayıs tatili dışı çok uygun", "22–30 °C · Great value outside May break"),
          l("20–27 °C · Ideaal voor strand & stedentrip", "20–27 °C · Deniz ve şehir gezisi için ideal", "20–27 °C · Ideal beach & city weather"),
          l("21–28 °C · Groen eiland, rustige stranden", "21–28 °C · Sakin plajlar, uygun fiyat", "21–28 °C · Quiet beaches, lower fares"),
        ],
        [
          l("Juli – augustus (hoogseizoen)", "Temmuz – Ağustos (yüksek sezon)", "July – August (peak)"),
          l("33–38 °C · Piekprijzen, vroeg boeken", "33–38 °C · En pahalı dönem, erken al", "33–38 °C · Peak fares, book early"),
          l("28–34 °C · Druk aan de costa's", "28–34 °C · Sahiller kalabalık", "28–34 °C · Busy coasts & highest fares"),
          l("29–34 °C · Veel directe chartervluchten", "29–34 °C · Bol direkt uçuş ama pahalı", "29–34 °C · Frequent flights, peak prices"),
        ],
        [
          l("September – oktober (naseizoen)", "Eylül – Ekim (son sezon)", "Sept – Oct (autumn)"),
          l("24–31 °C · Warmste zeewater & lage prijzen", "24–31 °C · Deniz sıcak, biletler uygun", "24–31 °C · Warm sea & falling fares"),
          l("22–28 °C · Favoriete maand voor Andalusië", "22–28 °C · Endülüs için en keyifli dönem", "22–28 °C · Sweet spot for Andalusia"),
          l("22–28 °C · Heerlijke nazomer tot half okt", "22–28 °C · Ekim ortasına kadar yaz havası", "22–28 °C · Lovely late summer until mid-Oct"),
        ],
        [
          l("November – maart (winterzon)", "Kasım – Mart (kış güneşi)", "Nov – Mar (winter)"),
          l("14–18 °C · Laagste prijzen, rustig & stedentrips", "14–18 °C · En ucuz biletler, şehir gezisi", "14–18 °C · Lowest fares, Istanbul city breaks"),
          l("16–20 °C · Zacht in Málaga & Canarische Eilanden", "16–20 °C · Málaga ve Kanarya'da ılık", "16–20 °C · Mild in Málaga & Canary Islands"),
          l("14–17 °C · Beperkte directe vluchten (Athene wel)", "14–17 °C · Atina yıl boyu uygun", "14–17 °C · Athens year-round, islands quiet"),
        ],
      ],
    },
    sections: [
      {
        heading: l("1. Het gouden schouderseizoen: half mei–juni en september–oktober", "1. Altın dönem: Mayıs sonu–Haziran ve Eylül–Ekim", "1. The golden shoulder months: late May–June & Sept–Oct"),
        body: l(
          "In de weken net na de meivakantie (half mei tot eind juni) en net na de zomervakantie (september tot half oktober) zakken zowel vliegtickets als huurauto's flink in prijs. De Middellandse Zee is in september en oktober nog heerlijk opgewarmd van de zomer.",
          "Mayıs tatilinden hemen sonraki haftalarda (Mayıs ortası–Haziran sonu) ve yaz tatili biter bitmez (Eylül–Ekim ortası) hem uçak biletleri hem araç kiralama fiyatları belirgin şekilde düşer; üstelik Akdeniz suyu Eylül–Ekim'de hâlâ sıcacıktır.",
          "Right after the May break (mid-May to late June) and right after summer holidays (September to mid-October), flight and car rental prices drop sharply while the Mediterranean sea stays warm.",
        ),
      },
      {
        heading: l("2. Gebonden aan schoolvakanties? Zo bespaar je alsnog", "2. Okul tatiline bağlıysan yine de nasıl tasarruf edersin?", "2. Tied to school holidays? How to still save"),
        body: l(
          "Vergelijk altijd vertrek vanaf Schiphol, Eindhoven, Rotterdam én Düsseldorf of Brussel. Doordat Duitse deelstaten (zoals NRW) en België soms een week eerder of later vakantie hebben, zijn vluchten vanaf DUS of BRU in de Nederlandse vakantieweken geregeld honderden euro's goedkoper voor een gezin.",
          "Schiphol, Eindhoven, Rotterdam'ın yanında mutlaka Düsseldorf (DUS) ve Brüksel'i (BRU) de kıyasla. Almanya NRW eyaleti ve Belçika tatil tarihleri Hollanda'yla birebir çakışmadığı için ailece yüzlerce euro fark çıkabiliyor.",
          "Compare departures from Schiphol, Eindhoven, Rotterdam plus Düsseldorf and Brussels. Because German (NRW) and Belgian holiday dates rarely overlap 100% with Dutch regions, border airports often save families hundreds of euros.",
        ),
      },
      {
        heading: l("3. Stedentrips vs. strandvakantie: kies het juiste vliegveld", "3. Şehir gezisi vs. deniz tatili: doğru rota seçimi", "3. City breaks vs. beach trips"),
        body: l(
          "Voor stedentrips zoals Istanbul, Barcelona, Athene, Rome en Lissabon zijn maart–mei en oktober–november ideaal: geen verzengende hitte en de laagste vliegtarieven. Boek populaire musea en attracties in deze maanden ook vooraf om wachtrijen te vermijden.",
          "İstanbul, Barselona, Atina, Roma ve Lizbon gibi şehir gezileri için Mart–Mayıs ve Ekim–Kasım en ideal dönemdir: bunaltıcı sıcak yok, biletler uygun. Müze ve popüler mekan biletlerini önceden alarak sıra beklemekten kurtulabilirsin.",
          "For city breaks like Istanbul, Barcelona, Athens, Rome and Lisbon, March–May and October–November bring comfortable sightseeing temperatures and the lowest airfares.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Wat is de goedkoopste maand om naar Turkije of Spanje te vliegen?", "Türkiye veya İspanya'ya uçmak için en ucuz ay hangisi?", "What is the cheapest month to fly to Turkey or Spain?"),
        a: l(
          "Voor de allerlaagste ticketprijzen zijn november, januari en februari het goedkoopst. Zoek je de beste combinatie van warm strandweer én lage prijzen, dan winnen begin juni en eind september/oktober.",
          "Mutlak en ucuz biletler Kasım, Ocak ve Şubat aylarındadır. Hem sıcak deniz havası hem uygun fiyat dengesinde ise Haziran başı ve Eylül sonu–Ekim açık ara kazanır.",
          "November, January and February offer the absolute lowest fares. For warm beach weather combined with low prices, early June and late September/October are hard to beat.",
        ),
      },
      {
        q: l("Kan ik in oktober nog zwemmen in Antalya, Kreta of Málaga?", "Ekim ayında Antalya, Girit veya Málaga'da hâlâ denize girilir mi?", "Is it still warm enough to swim in Antalya, Crete or Málaga in October?"),
        a: l(
          "Ja, vooral aan de Turkse Rivièra (Antalya/Alanya) en op zuidelijk Kreta ligt de zeewatertemperatuur in oktober vaak nog rond de 23–25 °C met overdag zonnige dagen rond 25–28 °C.",
          "Evet; özellikle Antalya/Alanya hattında ve Girit'in güneyinde Ekim ayında deniz suyu hâlâ 23–25 °C, gündüz havası ise 25–28 °C bandında seyreder.",
          "Yes — especially on Turkey's southern coast (Antalya/Alanya) and southern Crete, sea temperatures in October stay around 23–25 °C with sunny afternoons.",
        ),
      },
    ],
  },
  {
    slug: "vliegen-met-kinderen-tips",
    badge: l("Vliegen met kinderen", "Çocukla Uçuş Rehberi", "Flying with Kids", "Fliegen mit Kindern"),
    metaTitle: l(
      "Vliegen met kinderen & kinderwagen: regels, stoelen en slimme tips",
      "Çocukla ve bebek arabasıyla uçuş rehberi: kurallar ve pratik ipuçları",
      "Flying with kids & stroller: airline rules, seats and family tips",
      "Fliegen mit Kindern & Kinderwagen: Regeln und praktische Tipps",
    ),
    metaDescription: l(
      "Alles wat je moet weten als je met baby of kinderen vliegt vanaf Nederland: kinderwagen tot aan de gate, babyvoeding door de security, stoelkeuze en bespaartips voor gezinnen.",
      "Hollanda'dan bebek veya çocukla uçarken bilmen gereken her şey: uçağın kapısına kadar puset, güvenlikte bebek maması, koltuk seçimi ve aileler için tasarruf ipuçları.",
      "Practical guide to flying with a baby or children from Dutch airports: gate-checked strollers, baby food at security, seat rules and family savings.",
      "Alles zum Fliegen mit Baby oder Kindern ab den Niederlanden: Buggy bis ans Gate, Babynahrung durch die Security und Spartipps.",
    ),
    h1: l(
      "Vliegen met kinderen & kinderwagen vanaf Nederland",
      "Hollanda'dan çocukla ve bebek arabasıyla uçuş rehberi",
      "Flying with kids and a stroller from the Netherlands",
      "Fliegen mit Kindern und Buggy ab den Niederlanden",
    ),
    lead: l(
      "Met baby of kinderen vliegen hoeft geen stress te zijn als je de regels vooraf kent. Van gratis buggy tot aan de gate en babyvoeding door de security tot hoe je als gezin het slimst op ticket- en bagagekosten bespaart.",
      "Kuralları önceden bildiğinde bebekle veya çocukla uçmak çok daha kolay olur. Uçağın kapısına kadar ücretsiz pusetten güvenlikte bebek mamasına, ailece bilet ve bagajda tasarruf yöntemlerine kadar özetledik.",
      "Flying with a baby or young children is far smoother once you know the airport and airline rules ahead of time — from free gate-checked strollers to security liquids and family fare tips.",
      "Mit guter Vorbereitung wird das Fliegen mit Baby oder Kindern deutlich entspannter — von Buggy am Gate bis zu Familientarifen.",
    ),
    updatedAt: "2026-12-06",
    table: {
      headers: [
        l("Leeftijd", "Yaş grubu", "Age group", "Alter"),
        l("Stoel & ticket", "Koltuk & bilet", "Seat & ticket", "Sitz & Ticket"),
        l("Bagage & kinderwagen", "Bagaj & puset", "Baggage & stroller", "Gepäck & Buggy"),
      ],
      rows: [
        [
          l("Baby (0 t/m 23 maanden)", "Bebek (0–23 ay)", "Infant (0–23 months)"),
          l("Op schoot tegen gereduceerd babytarief", "Kucakta indirimli bebek ücreti", "Lap infant at reduced fare"),
          l("Meestal 1 opvouwbare buggy gratis + luiertas (check airline)", "Çoğu havayolunda 1 katlanır puset ücretsiz", "Usually 1 folding buggy free (check airline)"),
        ],
        [
          l("Kind (2 t/m 11 jaar)", "Çocuk (2–11 yaş)", "Child (2–11 years)"),
          l("Eigen stoel (verplicht vanaf 2e verjaardag)", "Kendi koltuğu (2 yaşından itibaren zorunlu)", "Own seat required from 2nd birthday"),
          l("Zelfde bagageregels als volwassene; buggy vaak nog gratis", "Yetişkinle aynı bagaj hakkı; puset çoğu kez ücretsiz", "Same bag rules as adults; stroller often free"),
        ],
        [
          l("Jongere (12+ jaar)", "Genç (12+ yaş)", "Youth (12+ years)"),
          l("Volwassenentarief & eigen ID/paspoort", "Yetişkin tarifesi & geçerli pasaport/kimlik", "Adult fare & own passport/ID"),
          l("Standaard handbagage + eventueel bijgeboekte koffer", "Standart el bagajı + eklenen valiz", "Standard cabin + optional checked bag"),
        ],
      ],
    },
    sections: [
      {
        heading: l("1. Kinderwagen of buggy meenemen tot aan de gate", "1. Puset / bebek arabasını uçağın kapısına kadar götürme", "1. Bringing a stroller right to the gate"),
        body: l(
          "Bij de meeste airlines die vanaf Nederland vliegen (zoals KLM, Transavia, Corendon, Ryanair, TUI en Turkish Airlines) mag een inklapbare paraplubuggy gratis mee tot aan de gate. Geef dit bij het inchecken aan zodat de buggy een bagagelabel krijgt. Compacte reisbuggy's die binnen de handbagagematen passen mogen soms zelfs mee de cabine in.",
          "Hollanda'dan uçan çoğu havayolunda (KLM, Transavia, Corendon, Ryanair, TUI, THY) tek parça katlanabilir baston puset ücretsiz olarak uçağın kapısına kadar götürülebilir. Check-in kontuarında puset için bagaj etiketi almayı unutma; kabin ölçülerine sığan kompakt modeller bazı havayollarında kabine de alınabilir.",
          "Most airlines flying from the Netherlands allow a foldable umbrella stroller free to the boarding gate — just tag it at check-in. Ultra-compact travel strollers within cabin dimensions may even fit in the overhead bin.",
        ),
      },
      {
        heading: l("2. Babyvoeding en flesjes door de security", "2. Güvenlikten bebek maması ve su geçirme", "2. Baby food and milk through airport security"),
        body: l(
          "De 100 ml-vloeistofregel geldt niet voor noodzakelijke babyvoeding, gekookt water voor flesvoeding of potjes voor tijdens de vlucht. Houd deze apart bij de hand zodat de beveiliging ze snel kan controleren.",
          "100 ml sıvı kısıtlaması uçuş süresince gereken bebek maması, süt ve mama suyu için geçerli değildir. Güvenlik kontrolünde hızlıca göstermek için çantanın en üstünde ayrı bir poşette hazır tut.",
          "The 100 ml liquid limit does not apply to baby milk, sterilized water or baby food needed for the flight. Keep them easily accessible in your cabin bag for quick screening.",
        ),
        bullets: [
          l("Neem een lege drinkbeker mee voor oudere kinderen — na de security vul je die gratis bij een watertappunt.", "Büyük çocuklar için boş suluk al; güvenlikten sonra ücretsiz su çeşmesinden doldurabilirsin.", "Pack an empty reusable bottle for older kids to refill after security."),
          l("Zorg bij opstijgen en landen voor iets om op te zuigen of kauwen (speen, flesje of rozijntjes) tegen oorpijn.", "Kalkış ve inişte kulak basıncı için emzik, biberon veya atıştırmalık hazır bulundur.", "Offer a pacifier, bottle or snack during takeoff and landing to ease ear pressure."),
        ],
      },
      {
        heading: l("3. Stoelen naast elkaar & slim besparen als gezin", "3. Yan yana oturma ve ailece tasarruf ipuçları", "3. Sitting together & saving on family trips"),
        body: l(
          "Bij prijsvechters zoals Ryanair en Transavia kan stoelreservering verplicht of verstandig zijn als je gegarandeerd naast jonge kinderen wilt zitten. Check daarnaast altijd of één gezamenlijke ruimkoffer van 20–23 kg voor het hele gezin goedkoper is dan vier losse betaalde rolkoffers — én overweeg op de bestemming een huurauto met kinderzitje direct vanaf de luchthaven.",
          "Ryanair ve Transavia gibi düşük maliyetli havayollarında küçük çocukla yan yana oturmayı garantilemek için koltuk seçimi kurallarını kontrol et. Ayrıca 4 ayrı ücretli kabin valizi yerine ailece ortak 1 büyük uçak altı valizi (20–23 kg) çoğu zaman daha ucuza gelir; varış havalimanından çocuk koltuklu araç kiralamak da transfer stresini bitirir.",
          "On low-cost carriers, verify family seating rules early. Sharing one checked 20–23 kg suitcase often beats paying for four separate paid cabin trolleys — and pre-booking an airport rental car with a child seat makes arrival effortless.",
        ),
      },
    ],
    faqs: [
      {
        q: l("Heeft een baby of kind een eigen paspoort of ID-kaart nodig?", "Bebek veya çocuğun kendi pasaportu/kimliği gerekiyor mu?", "Does a baby need their own passport or ID card?"),
        a: l(
          "Ja, elk kind — ook een pasgeboren baby — heeft een eigen geldig reisdocument (paspoort of ID-kaart) nodig. Controleer voor bestemmingen buiten de EU (zoals Turkije, Marokko of Dubai) altijd vooraf de vereiste geldigheidsduur op Rijksoverheid.nl.",
          "Evet, yenidoğan bebek dahil her çocuğun kendi adına düzenlenmiş geçerli bir pasaportu veya (gideceğin ülkenin kurallarına göre) kimlik belgesi olması zorunludur. Uçuştan önce güncel pasaport geçerlilik süresini kontrol et.",
          "Yes — every child, including newborns, must have their own valid passport or accepted ID card. Always verify destination passport validity rules before flying.",
        ),
      },
      {
        q: l("Mag ik een autostoeltje gratis meenemen in het vliegtuig?", "Oto koltuğunu uçakta ücretsiz götürebilir miyim?", "Can I bring a car seat on a flight for free?"),
        a: l(
          "Veel luchtvaartmaatschappijen laten naast een buggy ook een autostoeltje of reisbedje gratis of tegen een klein tarief inchecken als ruimbagage. Controleer de exacte voorwaarden bij jouw maatschappij vóór je vertrekt — of reserveer een kinderzitje direct bij je huurauto.",
          "Birçok havayolu pusetin yanında oto koltuğu veya park yatağı da ücretsiz ya da düşük ücretle bagaj olarak kabul eder. Uçuştan önce havayolunun kuralına bak veya varışta kiralayacağın araca çocuk koltuğu ekle.",
          "Many airlines allow a car seat or travel cot as free or low-fee checked luggage alongside a stroller — check your airline's policy or add a child seat directly to your airport car rental.",
        ),
      },
    ],
  },
];

export const GUIDE_IMAGES: Record<GuideSlug, string> = {
  "handbagage-regels": "/images/visuals/guide-baggage.webp",
  "luchthavens-vergelijken": "/images/visuals/guide-airports.webp",
  "goedkoop-vliegen-tips": "/images/visuals/guide-cheap-flights.webp",
  "vlucht-vertraagd-vergoeding": "/images/visuals/flight-compensation.webp",
  "esim-buiten-de-eu": "/images/visuals/travel-esim.webp",
  "parkeren-luchthaven-nederland": "/images/visuals/guide-parking.webp",
  "beste-reistijd-turkije-spanje-griekenland": "/images/visuals/guide-seasons.webp",
  "vliegen-met-kinderen-tips": "/images/visuals/guide-kids.webp",
};

export function guideBySlug(slug: string): GuideSpec | null {
  const s = slug.trim().toLowerCase();
  return GUIDES.find((g) => g.slug === s) ?? null;
}

export function getAllGuideSlugs(): GuideSlug[] {
  return GUIDES.map((g) => g.slug);
}
