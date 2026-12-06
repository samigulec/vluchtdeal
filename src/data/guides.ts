// Hollanda odaklı kalıcı seyahat & tasarruf rehberleri (/gids/*).
// Hem yüksek hacimli bilgi aramalarından organik trafik çeker hem de Booking.com / DiscoverCars partner onayını güçlendirir.
import type { L } from "./mock/routes";

export type GuideSlug =
  | "handbagage-regels"
  | "luchthavens-vergelijken"
  | "goedkoop-vliegen-tips"
  | "vlucht-vertraagd-vergoeding";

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
];

export function guideBySlug(slug: string): GuideSpec | null {
  const s = slug.trim().toLowerCase();
  return GUIDES.find((g) => g.slug === s) ?? null;
}

export function getAllGuideSlugs(): GuideSlug[] {
  return GUIDES.map((g) => g.slug);
}
