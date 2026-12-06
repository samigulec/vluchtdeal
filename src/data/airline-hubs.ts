// Hollanda Google Keyword Planner verisine dayalı yüksek hacimli havayolu SEO sayfaları:
// /vliegtickets/corendon (1K–10K, Düşük), /vliegtickets/transavia (1K–10K, Orta),
// /vliegtickets/pegasus (100–1K, Orta), /vliegtickets/sunexpress (100–1K, Orta).
import type { L } from "./mock/routes";

export type AirlineHubSlug =
  | "corendon"
  | "transavia"
  | "pegasus"
  | "sunexpress"
  | "ryanair"
  | "klm"
  | "tui"
  | "easyjet";

export type AirlineHubFaq = { q: L; a: L };

export type AirlineHubSpec = {
  slug: AirlineHubSlug;
  name: string;
  /** Aviasales / Travelpayouts havayolu IATA kodları (öncelikli eşleştirme için) */
  iataCodes: string[];
  badge: L;
  metaTitle: L;
  metaDescription: L;
  h1: L;
  lead: L;
  /** Hollanda ve sınır havalimanlarından en sık uçtuğu kalkış hub'ları */
  hubs: ("AMS" | "EIN" | "RTM" | "DUS" | "BRU")[];
  /** En popüler varış destinasyonları */
  destinations: string[];
  /** Kısa, dürüst bilgi kartları (fiyat/ücret uydurmadan) */
  highlights: { title: L; text: L }[];
  faqs: AirlineHubFaq[];
};

const l = (nl: string, tr: string, en: string, de?: string, fr?: string, es?: string, it?: string): L => ({
  nl,
  tr,
  en,
  de: de ?? en,
  fr: fr ?? en,
  es: es ?? en,
  it: it ?? en,
});

export const AIRLINE_HUBS: AirlineHubSpec[] = [
  {
    slug: "corendon",
    name: "Corendon",
    iataCodes: ["CD", "XC", "XR"],
    badge: l("Corendon vliegtickets", "Corendon Uçak Biletleri", "Corendon Flights", "Corendon Flüge"),
    metaTitle: l(
      "Corendon vliegtickets vergelijken — Turkije, Curaçao & zonbestemmingen",
      "Corendon uçak biletleri — Hollanda'dan Antalya, Curaçao, Bodrum ve İzmir",
      "Compare Corendon flights from the Netherlands — Turkey, Curaçao & Spain",
      "Corendon Flüge vergleichen — Türkei, Curaçao & Sonnenziele",
    ),
    metaDescription: l(
      "Vergelijk Corendon vliegtickets en alternatieven vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel naar Antalya, Curaçao, Bodrum, Dalaman en Izmir.",
      "Amsterdam, Eindhoven, Rotterdam, Düsseldorf ve Brüksel'den Antalya, Curaçao, Bodrum, Dalaman ve İzmir'e Corendon uçuşlarını ve alternatiflerini canlı karşılaştır.",
      "Compare Corendon flight deals and alternatives from Amsterdam, Eindhoven, Rotterdam, Düsseldorf and Brussels to Antalya, Curaçao, Bodrum and Izmir.",
      "Vergleiche Corendon Flugtickets ab Amsterdam, Eindhoven, Düsseldorf und Brüssel nach Antalya, Curaçao, Bodrum und Izmir.",
    ),
    h1: l(
      "Corendon vliegtickets vergelijken vanaf Nederland",
      "Hollanda'dan Corendon uçak biletlerini karşılaştır",
      "Compare Corendon flights from the Netherlands",
      "Corendon Flüge ab den Niederlanden vergleichen",
    ),
    lead: l(
      "Corendon Dutch Airlines vliegt rechtstreeks vanaf Schiphol en regionale luchthavens naar populaire zonbestemmingen zoals Antalya, Curaçao, Bodrum, Dalaman, Izmir en Alanya. Vergelijk actuele retourprijzen van Corendon direct naast andere luchtvaartmaatschappijen.",
      "Corendon Dutch Airlines; Schiphol ve çevre havalimanlarından Antalya, Curaçao, Bodrum, Dalaman, İzmir ve Alanya gibi güneş rotalarına direkt uçar. Corendon ve diğer havayollarının güncel gidiş-dönüş fiyatlarını tek ekranda karşılaştır.",
      "Corendon Dutch Airlines operates direct flights from Amsterdam and nearby hubs to sun destinations including Antalya, Curaçao, Bodrum, Dalaman and Izmir. Compare live fares side by side with other airlines.",
      "Corendon fliegt direkt ab Amsterdam und regionalen Flughäfen nach Antalya, Curaçao, Bodrum, Dalaman und Izmir. Vergleiche aktuelle Preise direkt mit Alternativen.",
    ),
    hubs: ["AMS", "DUS", "BRU", "EIN", "RTM"],
    destinations: ["AYT", "CUR", "BJV", "DLM", "ADB", "GZP", "PMI", "ALC"],
    highlights: [
      {
        title: l("Sterk in Turkije & Curaçao", "Türkiye & Curaçao odaklı", "Strong on Turkey & Curaçao"),
        text: l(
          "Veel directe vluchten in het voorjaar, de zomer en de herfstvakantie naar Antalya, Bodrum, Dalaman, Alanya (Gazipaşa) en het hele jaar door naar Curaçao.",
          "İlkbahar, yaz ve sonbahar tatillerinde Antalya, Bodrum, Dalaman, Alanya (Gazipaşa) ve yıl boyu Curaçao'ya direkt seferler.",
          "Frequent direct flights to Antalya, Bodrum, Dalaman, Alanya (Gazipaşa) and year-round service to Curaçao.",
        ),
      },
      {
        title: l("Handbagage & ruimbagage", "El bagajı & uçak altı bagaj", "Cabin & checked baggage"),
        text: l(
          "Bij losse vliegtickets is kleine handbagage onder de stoel meestal inbegrepen; grote handbagage en ruimbagage boek je apart bij. Gebruik het bagagefilter in de live lijst om eerlijk te vergelijken.",
          "Tek biletlerde koltuk altı küçük çanta genelde dahildir; kabin valizi ve uçak altı bagaj ayrıca eklenir. Canlı listede bagaj filtresiyle toplam fiyatı karşılaştır.",
          "An under-seat personal item is typically included on flight-only tickets, while overhead cabin bags and checked luggage are optional add-ons.",
        ),
      },
      {
        title: l("Slim vergelijken op totaalprijs", "Toplam fiyatta akıllı karşılaştırma", "Compare total fares"),
        text: l(
          "Op dezelfde route en datum vliegen vaak ook SunExpress, Transavia, Pegasus of TUI. Met één zoekopdracht zie je meteen wie inclusief bagage het voordeligst is.",
          "Aynı tarih ve rotada SunExpress, Transavia, Pegasus veya TUI da uçar. Tek aramayla bagaj dahil en uygun seçeneği görürsün.",
          "SunExpress, Transavia, Pegasus and TUI often fly the same dates. Comparing side by side reveals the cheapest total price including bags.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Vanaf welke luchthavens vliegt Corendon in Nederland?",
          "Corendon Hollanda'da hangi havalimanlarından kalkıyor?",
          "Which Dutch airports does Corendon fly from?",
        ),
        a: l(
          "De meeste Corendon-vluchten vertrekken vanaf Amsterdam Schiphol (AMS), met in het vakantieseizoen ook vertrekopties vanaf regionale luchthavens en net over de grens (zoals Brussel en Düsseldorf).",
          "Corendon seferlerinin büyük kısmı Amsterdam Schiphol'dan (AMS) kalkar; tatil sezonunda bölge havalimanları ile Brüksel ve Düsseldorf alternatifleri de bulunur.",
          "Most Corendon flights depart from Amsterdam Schiphol (AMS), with seasonal departures from regional airports and nearby Brussels or Düsseldorf.",
        ),
      },
      {
        q: l(
          "Vliegt Corendon rechtstreeks naar Curaçao?",
          "Corendon Curaçao'ya direkt uçuyor mu?",
          "Does Corendon fly direct to Curaçao?",
        ),
        a: l(
          "Ja, Corendon biedt rechtstreekse vluchten van Amsterdam Schiphol (AMS) naar Curaçao (CUR). Vergelijk altijd de live prijzen naast KLM en TUI voor jouw gewenste vertrekdatum.",
          "Evet, Corendon Amsterdam Schiphol'dan (AMS) Curaçao'ya (CUR) direkt uçar. Tarihin için KLM ve TUI ile canlı karşılaştırma yapabilirsin.",
          "Yes, Corendon flies nonstop from Amsterdam Schiphol (AMS) to Curaçao (CUR). Always compare live dates alongside KLM and TUI.",
        ),
      },
      {
        q: l(
          "Kan ik bij vluchtdeal.nl direct Corendon vliegtickets boeken?",
          "vluchtdeal.nl üzerinden doğrudan Corendon bileti alabilir miyim?",
          "Do I book Corendon tickets directly on vluchtdeal.nl?",
        ),
        a: l(
          "vluchtdeal.nl vergelijkt live vliegtickets van Corendon en andere maatschappijen. Kies je een vlucht, dan boek je direct bij de luchtvaartmaatschappij of aanbieder van jouw keuze — zonder extra kosten.",
          "vluchtdeal.nl Corendon ve diğer havayollarının canlı fiyatlarını karşılaştırır. Seçtiğin uçuşu komisyon farkı olmadan doğrudan ilgili havayolu veya acenteden alırsın.",
          "vluchtdeal.nl compares live fares from Corendon and rival airlines; once you pick a flight, you book directly with your chosen airline or travel partner at no extra fee.",
        ),
      },
    ],
  },
  {
    slug: "transavia",
    name: "Transavia",
    iataCodes: ["HV"],
    badge: l("Transavia vliegtickets", "Transavia Uçak Biletleri", "Transavia Flights", "Transavia Flüge"),
    metaTitle: l(
      "Transavia vliegtickets vergelijken — Amsterdam, Eindhoven & Rotterdam",
      "Transavia uçak biletleri — Amsterdam, Eindhoven ve Rotterdam çıkışlı",
      "Compare Transavia flights from Amsterdam, Eindhoven & Rotterdam",
      "Transavia Flüge vergleichen — Amsterdam, Eindhoven & Rotterdam",
    ),
    metaDescription: l(
      "Vergelijk Transavia vliegtickets vanaf Eindhoven, Rotterdam en Amsterdam naar Málaga, Alicante, Mallorca, Valencia, Ibiza, Sevilla, Marrakech en Lissabon.",
      "Eindhoven, Rotterdam ve Amsterdam'dan Málaga, Alicante, Mallorca, Valencia, Ibiza, Sevilla, Marakeş ve Lizbon'a Transavia uçuşlarını karşılaştır.",
      "Compare Transavia flights from Eindhoven, Rotterdam and Amsterdam to Málaga, Alicante, Mallorca, Valencia, Ibiza, Seville, Marrakech and Lisbon.",
      "Vergleiche Transavia Flugtickets ab Eindhoven, Rotterdam und Amsterdam nach Málaga, Alicante, Mallorca, Valencia und Lissabon.",
    ),
    h1: l(
      "Transavia vliegtickets vergelijken vanaf Nederland",
      "Hollanda'dan Transavia uçak biletlerini karşılaştır",
      "Compare Transavia flights from the Netherlands",
      "Transavia Flüge ab den Niederlanden vergleichen",
    ),
    lead: l(
      "Transavia is een van de grootste Nederlandse luchtvaartmaatschappijen met vertrek vanaf Eindhoven (EIN), Rotterdam The Hague (RTM) en Amsterdam Schiphol (AMS). Vergelijk live retourprijzen naar Spanje, Portugal, Marokko, Italië en Griekenland.",
      "Transavia; Eindhoven (EIN), Rotterdam (RTM) ve Amsterdam Schiphol (AMS) çıkışlı en büyük Hollanda havayollarından biridir. İspanya, Portekiz, Fas, İtalya ve Yunanistan'a canlı fiyatları karşılaştır.",
      "Transavia is one of the largest Dutch airlines with bases at Eindhoven (EIN), Rotterdam (RTM) and Amsterdam Schiphol (AMS). Compare live return fares to Spain, Portugal, Morocco and Southern Europe.",
      "Transavia startet ab Eindhoven (EIN), Rotterdam (RTM) und Amsterdam Schiphol (AMS) zu Zielen in Spanien, Portugal, Marokko und Südeuropa.",
    ),
    hubs: ["EIN", "RTM", "AMS", "BRU"],
    destinations: ["AGP", "ALC", "PMI", "VLC", "IBZ", "SVQ", "RAK", "LIS"],
    highlights: [
      {
        title: l("3 Nederlandse bases: AMS, EIN & RTM", "3 Hollanda üssü: AMS, EIN & RTM", "3 Dutch hubs: AMS, EIN & RTM"),
        text: l(
          "Doordat Transavia vanaf zowel Schiphol als Eindhoven en Rotterdam vliegt, kun je makkelijk prijzen en vertrektijden tussen deze drie luchthavens vergelijken.",
          "Transavia hem Schiphol'dan hem Eindhoven ve Rotterdam'dan uçtuğu için üç havalimanı arasında fiyat ve saat kıyaslaması çok kolaydır.",
          "With bases at Schiphol, Eindhoven and Rotterdam, comparing departure airports often unlocks much cheaper fares on the same route.",
        ),
      },
      {
        title: l("Topkeuze voor Spanje & Marokko", "İspanya & Fas için güçlü ağ", "Strong Spain & Morocco network"),
        text: l(
          "Dagelijkse en wekelijkse directe vluchten naar Málaga, Alicante, Valencia, Sevilla, Mallorca, Ibiza, Lissabon en Marrakech.",
          "Málaga, Alicante, Valencia, Sevilla, Mallorca, Ibiza, Lizbon ve Marakeş'e sık direkt uçuşlar.",
          "Frequent direct routes to Málaga, Alicante, Valencia, Seville, Mallorca, Ibiza, Lisbon and Marrakech.",
        ),
      },
      {
        title: l("Let op handbagage bij het Basic-tarief", "Basic tarifede kabin bagajına dikkat", "Check cabin bag rules on Basic"),
        text: l(
          "Bij het goedkoopste tarief is alleen een kleine tas onder de stoel inbegrepen; een rolkoffer of ruimbagage kun je bijboeken. Vergelijk daarom altijd inclusief de bagage die je meeneemt.",
          "En ucuz tarifede yalnızca koltuk altı küçük çanta dahildir; kabin valizi veya uçak altı bagajı sonradan eklenir. Toplam fiyatı bagaj filtresiyle kıyasla.",
          "Basic fares include only an under-seat bag; overhead cabin bags and checked luggage cost extra, so always compare total prices with your baggage.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Vanaf welke luchthaven is Transavia het goedkoopst?",
          "Transavia en ucuz hangi havalimanından kalkıyor?",
          "Which airport is cheapest for Transavia flights?",
        ),
        a: l(
          "Dat verschilt per week en bestemming: Eindhoven (EIN) en Rotterdam (RTM) zijn buiten de schoolvakanties vaak voordeliger voor Spanje, terwijl Schiphol (AMS) meer vluchttijden per dag biedt.",
          "Haftaya ve rotaya göre değişir: okul tatilleri dışında İspanya için Eindhoven (EIN) ve Rotterdam (RTM) sıkça daha ucuzdur; Schiphol (AMS) ise gün içi daha fazla saat seçeneği sunar.",
          "It varies by week: Eindhoven (EIN) and Rotterdam (RTM) are often cheaper outside school holidays, while Schiphol (AMS) offers more daily departures.",
        ),
      },
      {
        q: l(
          "Hoe vergelijk ik Transavia met Ryanair, Vueling en easyJet?",
          "Transavia'yı Ryanair, Vueling ve easyJet ile nasıl karşılaştırırım?",
          "How do I compare Transavia against Ryanair, Vueling and easyJet?",
        ),
        a: l(
          "Klik hieronder op jouw bestemming of start een zoekopdracht op vluchtdeal.nl: we tonen alle luchtvaartmaatschappijen op dezelfde route en datum direct onder elkaar.",
          "Aşağıdan istediğin şehre tıkla veya arama yap: aynı rota ve tarihteki tüm havayolları tek listede alt alta görünür.",
          "Click any destination below or run a search on vluchtdeal.nl to view Transavia side by side with Ryanair, Vueling, KLM and easyJet.",
        ),
      },
    ],
  },
  {
    slug: "pegasus",
    name: "Pegasus",
    iataCodes: ["PC"],
    badge: l("Pegasus vliegtickets", "Pegasus Uçak Biletleri", "Pegasus Flights", "Pegasus Flüge"),
    metaTitle: l(
      "Pegasus vliegtickets vergelijken — Istanbul, Antalya, Izmir & Ankara",
      "Pegasus uçak biletleri — Hollanda'dan İstanbul, Antalya, İzmir, Ankara ve Kayseri",
      "Compare Pegasus Airlines flights from Amsterdam, Eindhoven, Rotterdam & Düsseldorf",
      "Pegasus Flüge vergleichen — Istanbul, Antalya, Izmir & Ankara",
    ),
    metaDescription: l(
      "Vergelijk Pegasus Airlines vliegtickets vanaf Amsterdam, Rotterdam, Eindhoven, Düsseldorf en Brussel naar Istanbul (SAW), Antalya, Izmir, Ankara, Kayseri en Gaziantep.",
      "Amsterdam, Rotterdam, Eindhoven, Düsseldorf ve Brüksel'den İstanbul (SAW), Antalya, İzmir, Ankara, Kayseri ve Gaziantep'e Pegasus biletlerini karşılaştır.",
      "Compare Pegasus Airlines flight deals from Amsterdam, Rotterdam, Eindhoven, Düsseldorf and Brussels to Istanbul (SAW), Antalya, Izmir, Ankara and Kayseri.",
      "Vergleiche Pegasus Airlines Flüge ab Amsterdam, Rotterdam, Eindhoven und Düsseldorf nach Istanbul (SAW), Antalya, Izmir und Ankara.",
    ),
    h1: l(
      "Pegasus vliegtickets vergelijken naar Turkije",
      "Hollanda'dan Pegasus uçak biletlerini karşılaştır",
      "Compare Pegasus Airlines flights to Turkey",
      "Pegasus Flüge in die Türkei vergleichen",
    ),
    lead: l(
      "Pegasus Airlines vliegt scherp geprijsd vanaf Amsterdam (AMS), Rotterdam (RTM), Eindhoven (EIN), Düsseldorf (DUS) en Brussel (BRU) naar Istanbul Sabiha Gökçen (SAW), Antalya, Izmir, Ankara, Kayseri en tientallen binnenlandse Turkse steden.",
      "Pegasus Havayolları; Amsterdam (AMS), Rotterdam (RTM), Eindhoven (EIN), Düsseldorf (DUS) ve Brüksel'den (BRU) İstanbul Sabiha Gökçen (SAW), Antalya, İzmir, Ankara, Kayseri ve Anadolu şehirlerine ekonomik uçuşlar sunar.",
      "Pegasus Airlines offers budget-friendly flights from Amsterdam, Rotterdam, Eindhoven, Düsseldorf and Brussels to Istanbul Sabiha Gökçen (SAW), Antalya, Izmir, Ankara, Kayseri and domestic connections across Turkey.",
      "Pegasus Airlines bietet günstige Flüge ab Amsterdam, Rotterdam, Eindhoven, Düsseldorf und Brüssel nach Istanbul (SAW), Antalya, Izmir und Ankara.",
    ),
    hubs: ["AMS", "RTM", "EIN", "DUS", "BRU"],
    destinations: ["city:IST", "AYT", "ADB", "ESB", "ASR", "GZT", "BJV", "DLM"],
    highlights: [
      {
        title: l("Hub Istanbul Sabiha Gökçen (SAW)", "İstanbul Sabiha Gökçen (SAW) üssü", "Istanbul Sabiha Gökçen (SAW) hub"),
        text: l(
          "Via SAW biedt Pegasus snelle doorverbindingen naar bijna elke stad in Turkije (zoals Kayseri, Gaziantep, Trabzon, Adana en Malatya), naast directe zomerroutes.",
          "SAW üzerinden Kayseri, Gaziantep, Trabzon, Adana ve Malatya dahil Türkiye'nin neredeyse her şehrine aktarmalı, yazın ise birçok kıyı şehrine direkt seferler sunar.",
          "Via SAW, Pegasus connects seamlessly to cities across Turkey (Kayseri, Gaziantep, Trabzon, Adana) alongside direct coastal routes.",
        ),
      },
      {
        title: l("Vertrek vanaf 5 luchthavens rond NL", "Hollanda çevresi 5 havalimanı", "5 NL & border departure hubs"),
        text: l(
          "Naast Amsterdam Schiphol vliegt Pegasus ook regelmatig vanaf Rotterdam, Eindhoven, Düsseldorf en Brussel — vergelijk de vertrekknoppen hieronder om flink te besparen.",
          "Amsterdam dışında Rotterdam, Eindhoven, Düsseldorf ve Brüksel kalkışlı seferleri de karşılaştırarak ciddi fiyat farkı yakalayabilirsin.",
          "Besides Amsterdam, check Rotterdam, Eindhoven, Düsseldorf and Brussels below — nearby hubs frequently show lower fares.",
        ),
      },
      {
        title: l("Light vs. Saver (ruimbagage)", "Light vs. Saver (bagajlı paket)", "Light vs. Saver baggage tiers"),
        text: l(
          "Het Light-tarief is scherp geprijsd voor reizen met alleen een kleine tas. Neem je koffers mee voor familiebezoek, schakel dan het bagagefilter in de live lijst in.",
          "Light tarife yalnızca küçük çantayla uçanlar için uygundur; aile ziyareti için valiz alacaksan canlı listede bagaj filtresini açarak gerçek toplam fiyatı gör.",
          "Light fares are ideal for minimal luggage; if you travel with checked suitcases, turn on the baggage filter in live results to compare true totals.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Op welke luchthaven in Istanbul landt Pegasus?",
          "Pegasus İstanbul'da hangi havalimanına iniyor?",
          "Which Istanbul airport does Pegasus fly to?",
        ),
        a: l(
          "Pegasus landt vrijwel altijd op Istanbul Sabiha Gökçen (SAW) aan de Aziatische kant. Vanaf SAW rijdt de M4-metro rechtstreeks richting Kadıköy en aansluitend de Marmaray naar de Europese kant.",
          "Pegasus neredeyse tüm seferlerinde Anadolu yakasındaki İstanbul Sabiha Gökçen'e (SAW) iner. M4 metrosu ile Kadıköy ve Marmaray bağlantısı doğrudan havalimanından kalkar.",
          "Pegasus operates primarily at Istanbul Sabiha Gökçen (SAW) on the Asian side, connected directly by the M4 metro line.",
        ),
      },
      {
        q: l(
          "Wanneer zijn Pegasus vliegtickets het goedkoopst?",
          "Pegasus biletleri ne zaman en ucuz olur?",
          "When are Pegasus flights cheapest?",
        ),
        a: l(
          "Buiten de Nederlandse schoolvakanties (januari–maart en november) zijn de tarieven vaak het laagst. Voor de zomervakantie loont het om ruim vooraf en ook vanaf Düsseldorf of Rotterdam te vergelijken.",
          "Hollanda okul tatilleri dışında (Ocak–Mart ve Kasım) fiyatlar en düşük seviyededir. Yaz tatili için erken bakmak ve Düsseldorf / Rotterdam çıkışlarını da kıyaslamak kazandırır.",
          "Outside Dutch school holidays (January–March and November) fares are lowest. For summer, booking early and checking Düsseldorf or Rotterdam often saves significantly.",
        ),
      },
    ],
  },
  {
    slug: "sunexpress",
    name: "SunExpress",
    iataCodes: ["XQ"],
    badge: l("SunExpress vliegtickets", "SunExpress Uçak Biletleri", "SunExpress Flights", "SunExpress Flüge"),
    metaTitle: l(
      "SunExpress vliegtickets vergelijken — Antalya, Izmir, Ankara & Dalaman",
      "SunExpress uçak biletleri — Amsterdam, Eindhoven, Rotterdam ve Düsseldorf çıkışlı",
      "Compare SunExpress flights to Antalya, Izmir, Ankara, Dalaman & Kayseri",
      "SunExpress Flüge vergleichen — Antalya, Izmir, Ankara & Dalaman",
    ),
    metaDescription: l(
      "Vergelijk directe SunExpress vliegtickets vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel naar Antalya, Izmir, Ankara, Dalaman, Bodrum en Kayseri.",
      "Amsterdam, Eindhoven, Rotterdam, Düsseldorf ve Brüksel'den Antalya, İzmir, Ankara, Dalaman, Bodrum, Kayseri ve Trabzon'a direkt SunExpress uçuşlarını karşılaştır.",
      "Compare direct SunExpress flights from Amsterdam, Eindhoven, Rotterdam, Düsseldorf and Brussels to Antalya, Izmir, Ankara, Dalaman, Bodrum and Kayseri.",
      "Vergleiche direkte SunExpress Flüge ab Amsterdam, Eindhoven, Rotterdam und Düsseldorf nach Antalya, Izmir, Ankara, Dalaman und Kayseri.",
    ),
    h1: l(
      "SunExpress vliegtickets vergelijken naar Turkije",
      "Hollanda'dan SunExpress uçak biletlerini karşılaştır",
      "Compare SunExpress flights to Turkey",
      "SunExpress Flüge in die Türkei vergleichen",
    ),
    lead: l(
      "SunExpress (joint venture van Turkish Airlines en Lufthansa) staat bekend om directe vluchten naar Antalya, Izmir, Ankara, Kayseri, Gaziantep, Bodrum, Dalaman en Trabzon — vanaf Amsterdam, Eindhoven, Rotterdam, Düsseldorf en Brussel.",
      "Turkish Airlines ve Lufthansa ortaklığı SunExpress; Amsterdam, Eindhoven, Rotterdam, Düsseldorf ve Brüksel'den Antalya, İzmir, Ankara, Kayseri, Gaziantep, Bodrum, Dalaman ve Trabzon'a direkt uçuşlarıyla öne çıkar.",
      "SunExpress (a Turkish Airlines & Lufthansa joint venture) is known for direct flights to Antalya, Izmir, Ankara, Kayseri, Gaziantep, Bodrum, Dalaman and Trabzon from NL and border airports.",
      "SunExpress (Joint Venture von Turkish Airlines und Lufthansa) bietet zahlreiche Direktflüge nach Antalya, Izmir, Ankara, Kayseri, Bodrum und Dalaman.",
    ),
    hubs: ["AMS", "DUS", "EIN", "RTM", "BRU"],
    destinations: ["AYT", "ADB", "ESB", "DLM", "BJV", "ASR", "GZT", "TZX"],
    highlights: [
      {
        title: l("Direct naar Anatolië & de kust", "Anadolu ve kıyılara direkt uçuş", "Direct to Anatolia & the coast"),
        text: l(
          "Naast Antalya en Izmir biedt SunExpress in het hoogseizoen ook veel rechtstreekse vluchten naar Ankara, Kayseri, Gaziantep en Trabzon zonder overstap in Istanbul.",
          "Antalya ve İzmir'in yanı sıra yüksek sezonda İstanbul aktarması olmadan Ankara, Kayseri, Gaziantep ve Trabzon'a direkt seferler düzenler.",
          "Beyond Antalya and Izmir, SunExpress runs seasonal nonstop flights to Ankara, Kayseri, Gaziantep and Trabzon without changing in Istanbul.",
        ),
      },
      {
        title: l("Sterk aanbod vanaf Düsseldorf (DUS)", "Düsseldorf (DUS) çıkışında çok güçlü", "Strong Düsseldorf (DUS) schedule"),
        text: l(
          "Woon je in Oost- of Zuid-Nederland? Düsseldorf (DUS) heeft vaak het grootste aantal directe SunExpress-vluchten én lagere prijzen buiten de Duitse vakantieweken.",
          "Hollanda'nın doğu veya güneyindeysen Düsseldorf (DUS) çıkışlı direkt SunExpress sefer sayısı çok yüksektir ve Alman tatil haftaları dışında ciddi avantaj sağlar.",
          "Düsseldorf (DUS) offers one of SunExpress's largest schedules and frequently beats Schiphol prices outside German school break dates.",
        ),
      },
      {
        title: l("Tarieven met en zonder ruimbagage", "Bagajlı ve bagajsız tarife seçenekleri", "Fares with or without checked bags"),
        text: l(
          "SunExpress biedt SunLight (alleen handbagage) en SunEco / SunClassic (inclusief ruimbagage). Met het bagagefilter zie je direct het goedkoopste tarief inclusief koffer.",
          "SunLight (yalnızca el bagajı) ve SunEco / SunClassic (uçak altı bagaj dahil) paketleri vardır; bagaj filtresiyle valiz dahil gerçek fiyatı hemen karşılaştır.",
          "Choose between SunLight (cabin only) and SunEco/SunClassic (with checked baggage); toggle baggage in live results to compare total cost.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Van welke maatschappij is SunExpress?",
          "SunExpress hangi havayoluna ait?",
          "Who owns SunExpress?",
        ),
        a: l(
          "SunExpress is een joint venture van Turkish Airlines en Lufthansa, gespecialiseerd in vakantie- en familievluchten tussen Europa en Turkije.",
          "SunExpress, Turkish Airlines ve Lufthansa ortaklığıyla kurulmuş, Avrupa–Türkiye arasında direkt uçuşlara odaklanan bir havayoludur.",
          "SunExpress is a joint venture between Turkish Airlines and Lufthansa specializing in direct flights between Europe and Turkey.",
        ),
      },
      {
        q: l(
          "Vliegt SunExpress vanaf Eindhoven en Rotterdam?",
          "SunExpress Eindhoven ve Rotterdam'dan uçuyor mu?",
          "Does SunExpress fly from Eindhoven and Rotterdam?",
        ),
        a: l(
          "Ja, SunExpress heeft naast Amsterdam (AMS) en Düsseldorf (DUS) ook directe routes vanaf Eindhoven (EIN), Rotterdam (RTM) en Brussel (BRU), met name naar Antalya en Izmir.",
          "Evet, Amsterdam (AMS) ve Düsseldorf (DUS) dışında Eindhoven (EIN), Rotterdam (RTM) ve Brüksel'den (BRU) özellikle Antalya ve İzmir'e direkt seferleri bulunur.",
          "Yes, alongside Amsterdam (AMS) and Düsseldorf (DUS), SunExpress operates direct routes from Eindhoven (EIN), Rotterdam (RTM) and Brussels (BRU).",
        ),
      },
    ],
  },
  {
    slug: "ryanair",
    name: "Ryanair",
    iataCodes: ["FR", "RK", "RR", "AL"],
    badge: l("Ryanair vliegtickets", "Ryanair Uçak Biletleri", "Ryanair Flights", "Ryanair Flüge"),
    metaTitle: l(
      "Ryanair vliegtickets vergelijken — Eindhoven, Brussel & Weeze deals",
      "Ryanair uçak biletleri — Eindhoven, Brüksel ve Düsseldorf çıkışlı fırsatlar",
      "Compare Ryanair flights from Eindhoven, Brussels & nearby hubs",
      "Ryanair Flüge vergleichen — Eindhoven, Brüssel & Niederrhein",
    ),
    metaDescription: l(
      "Goedkope Ryanair vliegtickets vanaf Eindhoven, Amsterdam, Brussel en Düsseldorf naar Londen, Málaga, Alicante, Mallorca, Faro, Rome, Milaan en Dublin. Vergelijk live prijzen.",
      "Eindhoven, Amsterdam ve Brüksel'den Londra, Málaga, Alicante, Mallorca, Faro, Roma ve Milano'ya Ryanair uçuşlarını canlı karşılaştır.",
      "Compare cheap Ryanair flights from Eindhoven, Amsterdam and Brussels to London, Málaga, Alicante, Mallorca, Faro, Rome, Milan and Dublin.",
      "Vergleiche günstige Ryanair Flüge ab Eindhoven, Amsterdam und Brüssel nach London, Málaga, Alicante, Mallorca, Faro, Rom und Mailand.",
    ),
    h1: l(
      "Ryanair vliegtickets vergelijken vanaf Eindhoven & Nederland",
      "Eindhoven ve Hollanda'dan Ryanair uçak biletleri",
      "Compare Ryanair flights from Eindhoven & the Netherlands",
      "Ryanair Flüge ab Eindhoven & den Niederlanden vergleichen",
    ),
    lead: l(
      "Ryanair is vaak de goedkoopste keuze voor stedentrips en zonvakanties vanaf Eindhoven Airport (EIN) en Brussel Charleroi naar Londen, Spanje, Portugal, Italië en Ierland. Vergelijk de actuele retourprijzen van Ryanair direct naast Transavia, easyJet en Vueling.",
      "Ryanair, Eindhoven (EIN) ve Brüksel'den Londra, İspanya, Portekiz, İtalya ve İrlanda'ya sık sık en ucuz direkt biletleri sunar. Canlı fiyatları Transavia, easyJet ve Vueling ile yan yana karşılaştır.",
      "Ryanair is frequently the lowest-cost option for city breaks and sun trips from Eindhoven (EIN) and Brussels to London, Spain, Portugal, Italy and Ireland. Compare live fares side by side.",
      "Ryanair bietet ab Eindhoven und Brüssel oft die günstigsten Direktflüge nach London, Spanien, Portugal, Italien und Irland.",
    ),
    hubs: ["EIN", "BRU", "AMS", "DUS", "RTM"],
    destinations: ["LHR", "AGP", "ALC", "PMI", "FAO", "FCO", "MXP", "DUB"],
    highlights: [
      {
        title: l("Grootste basis in Eindhoven", "Eindhoven'daki en güçlü üs", "Major Eindhoven base"),
        text: l(
          "Vanaf Eindhoven Airport (EIN) biedt Ryanair tientallen directe Europese routes met zeer scherpe basistarieven, vaak onder €60 retour buiten de schoolvakanties.",
          "Eindhoven Havalimanı'ndan (EIN) Avrupa'nın onlarca şehrine direkt seferler ve okul tatili dışında sıkça €60 altı gidiş-dönüş fırsatları.",
          "Dozens of direct European routes from Eindhoven Airport (EIN), frequently under €60 return outside school holidays.",
        ),
      },
      {
        title: l("Alleen kleine tas in het basistarief", "Temel pakette koltuk altı çanta", "Under-seat bag in base fare"),
        text: l(
          "Het goedkoopste Ryanair-tarief bevat een kleine tas onder de stoel (40×20×25 cm). Wil je een rolkoffer of ruimbagage meenemen? Vergelijk dan direct de totaalprijs met Transavia of KLM.",
          "En ucuz Ryanair paketinde yalnızca koltuk altı küçük çanta (40×20×25 cm) dahildir. Kabin veya büyük valiz gerekiyorsa toplam fiyatı Transavia veya KLM ile kıyasla.",
          "Base fares include one small under-seat bag (40×20×25 cm). If you need a cabin trolley or checked bag, compare total prices with Transavia or KLM.",
        ),
      },
      {
        title: l("Check de aankomstluchthaven", "Varış havalimanını kontrol et", "Check the arrival airport"),
        text: l(
          "Ryanair vliegt vaak op secundaire luchthavens zoals Londen Stansted (STN) of Milaan Bergamo (BGY). Houd rekening met de trein- of bustijd naar het centrum.",
          "Ryanair sıklıkla Londra Stansted (STN) veya Milano Bergamo (BGY) gibi ikincil havalimanlarına iner; şehir merkezi transferini hesaba kat.",
          "Ryanair often serves secondary airports such as London Stansted (STN) or Milan Bergamo (BGY) — factor in airport transfer time.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Vanaf welke luchthavens vliegt Ryanair in Nederland?",
          "Ryanair Hollanda'da hangi havalimanlarından kalkıyor?",
          "Which Dutch airports does Ryanair fly from?",
        ),
        a: l(
          "Ryanair heeft zijn grootste Nederlandse netwerk op Eindhoven Airport (EIN) en vliegt ook beperkt vanaf Amsterdam Schiphol (AMS) en Maastricht. Net over de grens zijn Weeze (NRN) en Brussel Charleroi (CRL) grote Ryanair-hubs.",
          "Ryanair'in Hollanda'daki ana üssü Eindhoven (EIN) olup sınırlı sayıda Amsterdam Schiphol (AMS) seferi vardır; sınır ötesinde Weeze (NRN) ve Brüksel Charleroi (CRL) de büyük üsleridir.",
          "Ryanair's main Dutch base is Eindhoven (EIN), plus select Amsterdam (AMS) routes, and major cross-border hubs at Weeze (NRN) and Brussels Charleroi (CRL).",
        ),
      },
      {
        q: l(
          "Welke handbagage is gratis bij Ryanair?",
          "Ryanair'de hangi el bagajı ücretsizdir?",
          "What hand luggage is free on Ryanair?",
        ),
        a: l(
          "Eén klein persoonlijk item van maximaal 40×20×25 cm dat onder de stoel voor je past. Een grotere trolley voor het bagagevak vereist Priority of een bijgeboekte koffer.",
          "Ön koltuğun altına sığan en fazla 40×20×25 cm boyutunda 1 küçük kişisel çanta ücretsizdir; üst dolap kabin valizi ek pakete tabidir.",
          "One small personal bag up to 40×20×25 cm that fits under the seat in front of you; overhead cabin bags require Priority.",
        ),
      },
    ],
  },
  {
    slug: "klm",
    name: "KLM",
    iataCodes: ["KL", "WA"],
    badge: l("KLM vliegtickets", "KLM Uçak Biletleri", "KLM Flights", "KLM Flüge"),
    metaTitle: l(
      "KLM vliegtickets vergelijken vanaf Amsterdam Schiphol — Europa & verre reizen",
      "KLM uçak biletleri — Amsterdam Schiphol'den Avrupa, Curaçao ve Amerika",
      "Compare KLM flights from Amsterdam Schiphol — Europe & long-haul",
      "KLM Flüge ab Amsterdam Schiphol vergleichen — Europa & Fernreisen",
    ),
    metaDescription: l(
      "Vergelijk actuele KLM vliegtickets vanaf Amsterdam Schiphol (AMS) naar Barcelona, Lissabon, Rome, Londen, Curaçao, New York, Istanbul en Athene direct naast andere airlines.",
      "Amsterdam Schiphol'den (AMS) Barselona, Lizbon, Roma, Londra, Curaçao, New York, İstanbul ve Atina'ya KLM biletlerini alternatiflerle karşılaştır.",
      "Compare live KLM fares from Amsterdam Schiphol (AMS) to Barcelona, Lisbon, Rome, London, Curaçao, New York, Istanbul and Athens.",
      "Vergleiche aktuelle KLM Flüge ab Amsterdam Schiphol (AMS) nach Barcelona, Lissabon, Rom, London, Curaçao, New York und Istanbul.",
    ),
    h1: l(
      "KLM vliegtickets vergelijken vanaf Amsterdam Schiphol",
      "Amsterdam Schiphol'den KLM uçak biletlerini karşılaştır",
      "Compare KLM flights from Amsterdam Schiphol",
      "KLM Flüge ab Amsterdam Schiphol vergleichen",
    ),
    lead: l(
      "KLM vliegt rechtstreeks vanaf Amsterdam Schiphol (AMS) naar bijna alle grote Europese steden én intercontinentale toppers zoals Curaçao en New York — altijd inclusief rolkoffer in de cabine. Vergelijk KLM-prijzen live naast Transavia, easyJet en andere luchtvaartmaatschappijen.",
      "KLM, Amsterdam Schiphol'den (AMS) neredeyse tüm büyük Avrupa şehirlerine ve Curaçao ile New York gibi uzun hatlara kabin valizi dahil direkt uçar. KLM fiyatlarını diğer havayollarıyla canlı karşılaştır.",
      "KLM flies direct from Amsterdam Schiphol (AMS) across Europe plus long-haul favorites like Curaçao and New York, with an overhead cabin bag included on standard Economy tickets.",
      "KLM fliegt direkt ab Amsterdam Schiphol zu fast allen europäischen Metropolen sowie nach Curaçao und New York.",
    ),
    hubs: ["AMS", "DUS", "BRU"],
    destinations: ["BCN", "LIS", "FCO", "LHR", "CUR", "JFK", "IST", "ATH"],
    highlights: [
      {
        title: l("Handbagage + persoonlijk item inbegrepen", "Kabin valizi + kişisel çanta dahil", "Cabin bag + personal item included"),
        text: l(
          "Bij KLM Economy (ook Light) neem je standaard een trolley (55×35×25 cm) én een kleine tas mee (samen max. 12 kg) — vaak voordeliger dan een budgetticket plus bagage.",
          "KLM Economy (Light dahil) biletlerinde 55×35×25 cm kabin valizi + küçük çanta (toplam 12 kg) standart dahildir — bagaj eklenince bütçe havayollarından ucuz çıkabilir.",
          "Standard KLM Economy fares include a 55×35×25 cm cabin bag plus a small personal item (12 kg combined), often beating budget fares once bags are added.",
        ),
      },
      {
        title: l("Centrale luchthavens & gunstige tijden", "Merkezi havalimanları & iyi saatler", "Primary airports & schedules"),
        text: l(
          "KLM landt op de hoofdluchthavens zoals Londen Heathrow (LHR), Parijs CDG, Rome Fiumicino (FCO) en Barcelona El Prat (BCN) met meerdere dagelijkse vertrektijden.",
          "KLM, Londra Heathrow (LHR), Roma Fiumicino (FCO) ve Barselona El Prat (BCN) gibi ana havalimanlarına günde birden fazla seferle iner.",
          "KLM flies into primary airports like London Heathrow (LHR), Rome Fiumicino (FCO) and Barcelona El Prat (BCN) with multiple daily departures.",
        ),
      },
      {
        title: l("KLM Werelddeal Weken & aanbiedingen", "Kampanya dönemleri & karşılaştırma", "Seasonal deals & comparison"),
        text: l(
          "Buiten de schoolvakanties en tijdens actieweken dalen KLM-retourtjes binnen Europa regelmatig richting €110–€160. Vergelijk altijd live met nabijgelegen dagen.",
          "Okul tatilleri dışında KLM Avrupa gidiş-dönüş fiyatları sık sık €110–€160 bandına iner; yakın günlerle canlı karşılaştır.",
          "Outside school holidays, European KLM return fares regularly drop into the €110–€160 range — compare nearby dates live.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Is handbagage altijd inbegrepen bij KLM?",
          "KLM'de kabin valizi her zaman dahil mi?",
          "Is a cabin bag included on KLM?",
        ),
        a: l(
          "Ja, op KLM Economy-tickets (inclusief Light) mag je standaard 1 stuk handbagage van max. 55×35×25 cm én 1 klein accessoire meenemen, met een gezamenlijk gewicht tot 12 kg.",
          "Evet, KLM Economy (Light dahil) biletlerinde toplam 12 kg'a kadar 1 adet 55×35×25 cm kabin valizi ve 1 kişisel eşya standart dahildir.",
          "Yes, standard KLM Economy tickets (including Light) include 1 cabin bag (55×35×25 cm) plus 1 accessory up to 12 kg combined.",
        ),
      },
      {
        q: l(
          "Wanneer is KLM goedkoper dan een budgetmaatschappij?",
          "KLM ne zaman düşük maliyetli havayollarından ucuz olur?",
          "When is KLM cheaper than a budget airline?",
        ),
        a: l(
          "Zodra je een grote trolley (cabinekoffer) of ruimbagage nodig hebt, komt KLM inclusief bagage vaak goedkoper uit dan een los basistarief met dure bagagetoeslagen.",
          "Kabin valizi veya uçak altı bagaj ekleyeceksen, KLM'nin bagaj dahil toplam fiyatı ek bagaj ücretli bütçe biletlerinden daha uyguna gelebilir.",
          "Once you add a cabin trolley or checked suitcase, KLM's total price is often lower than a budget base fare plus baggage add-ons.",
        ),
      },
    ],
  },
  {
    slug: "tui",
    name: "TUI fly",
    iataCodes: ["OR", "TB", "X3", "BY"],
    badge: l("TUI fly vliegtickets", "TUI fly Uçak Biletleri", "TUI fly Flights", "TUI fly Flüge"),
    metaTitle: l(
      "TUI fly vliegtickets vergelijken — Curaçao, Griekenland, Spanje & Turkije",
      "TUI fly uçak biletleri — Hollanda'dan Curaçao, Yunanistan, İspanya ve Antalya",
      "Compare TUI fly flights from the Netherlands — Curaçao, Greece, Spain & Turkey",
      "TUI fly Flüge vergleichen — Curaçao, Griechenland, Spanien & Türkei",
    ),
    metaDescription: l(
      "Losse TUI fly vliegtickets vergelijken vanaf Amsterdam, Eindhoven, Rotterdam en Brussel naar Curaçao, Antalya, Kreta, Rhodos, Mallorca, Málaga en Faro.",
      "Amsterdam, Eindhoven, Rotterdam ve Brüksel'den Curaçao, Antalya, Girit, Rodos, Mallorca, Málaga ve Faro'ya TUI fly biletlerini karşılaştır.",
      "Compare TUI fly flight-only tickets from Amsterdam, Eindhoven, Rotterdam and Brussels to Curaçao, Antalya, Crete, Rhodes, Mallorca, Málaga and Faro.",
      "Vergleiche TUI fly Nur-Flug-Tickets ab Amsterdam, Eindhoven, Rotterdam und Brüssel nach Curaçao, Antalya, Kreta, Rhodos und Mallorca.",
    ),
    h1: l(
      "TUI fly vliegtickets vergelijken vanaf Nederland",
      "Hollanda'dan TUI fly uçak biletlerini karşılaştır",
      "Compare TUI fly flights from the Netherlands",
      "TUI fly Flüge ab den Niederlanden vergleichen",
    ),
    lead: l(
      "TUI fly Nederland en België vliegen rechtstreeks naar populaire zonbestemmingen zoals Curaçao, Antalya, Kreta, Rhodos, Kos, Mallorca, Málaga en Faro. Vergelijk actuele prijzen van TUI fly direct naast Transavia, Corendon en KLM.",
      "TUI fly Hollanda ve Belçika; Curaçao, Antalya, Girit, Rodos, Kos, Mallorca, Málaga ve Faro gibi güneş rotalarına direkt uçar. Güncel fiyatları Transavia, Corendon ve KLM ile tek ekranda karşılaştır.",
      "TUI fly Netherlands and Belgium operate direct sun routes to Curaçao, Antalya, Crete, Rhodes, Kos, Mallorca, Málaga and Faro. Compare live prices alongside Transavia, Corendon and KLM.",
      "TUI fly fliegt direkt zu beliebten Sonnenzielen wie Curaçao, Antalya, Kreta, Rhodos, Kos, Mallorca und Faro.",
    ),
    hubs: ["AMS", "EIN", "RTM", "BRU", "DUS"],
    destinations: ["CUR", "AYT", "HER", "RHO", "PMI", "AGP", "FAO", "KGS"],
    highlights: [
      {
        title: l("Sterk in zon- en eilandroutes", "Güneş ve ada rotalarında güçlü", "Strong on sun & island routes"),
        text: l(
          "Naast de ABC-eilanden (Curaçao) biedt TUI fly veel directe vakantieroutes naar de Griekse eilanden (Kreta, Rhodos, Kos), Spanje, Portugal en Turkije.",
          "Curaçao'nun yanı sıra Yunan adaları (Girit, Rodos, Kos), İspanya, Portekiz ve Türkiye'ye yoğun direkt tatil seferleri.",
          "Strong direct schedule to Curaçao, the Greek islands (Crete, Rhodes, Kos), Spain, Portugal and Turkey.",
        ),
      },
      {
        title: l("Vertrek vanaf 4 luchthavens", "4 farklı havalimanından kalkış", "Depart from 4 hubs"),
        text: l(
          "TUI fly vertrekt niet alleen vanaf Schiphol, maar ook vanaf Eindhoven, Rotterdam en Brussel — vergelijken tussen deze luchthavens bespaart vooral in de schoolvakanties.",
          "Yalnızca Schiphol değil; Eindhoven, Rotterdam ve Brüksel kalkışlarını kıyaslamak özellikle okul tatillerinde büyük fark yaratır.",
          "Departures from Amsterdam, Eindhoven, Rotterdam and Brussels — comparing airports saves heavily during school holidays.",
        ),
      },
      {
        title: l("Handbagage & stoelkeuze", "El bagajı ve koltuk seçimi", "Baggage & seat options"),
        text: l(
          "Bij losse TUI fly-tickets is een klein persoonlijk item onder de stoel standaard inbegrepen; grote handbagage en ruimbagage kies je naar wens bij.",
          "Tek biletlerde koltuk altı küçük çanta standart dahildir; kabin valizi ve büyük bagaj isteğe göre eklenir.",
          "Flight-only tickets include an under-seat personal item; overhead cabin bags and checked luggage are optional add-ons.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Kun je bij TUI ook losse vliegtickets boeken zonder hotel?",
          "TUI'de otelsiz sadece uçak bileti alınabiliyor mu?",
          "Can you book flight-only tickets with TUI fly?",
        ),
        a: l(
          "Ja, TUI fly verkoopt ook losse retour- en enkele tickets. Via vluchtdeal.nl vergelijk je deze direct met Transavia, Corendon, KLM en andere maatschappijen.",
          "Evet, TUI fly yalnızca uçak bileti de satar; vluchtdeal.nl üzerinden Transavia, Corendon ve KLM ile yan yana karşılaştırabilirsin.",
          "Yes, TUI fly sells flight-only tickets, which you can compare directly alongside Transavia, Corendon and KLM on vluchtdeal.nl.",
        ),
      },
      {
        q: l(
          "Vliegt TUI fly rechtstreeks naar Griekenland en Curaçao?",
          "TUI fly Yunanistan ve Curaçao'ya direkt uçuyor mu?",
          "Does TUI fly operate direct flights to Greece and Curaçao?",
        ),
        a: l(
          "Ja, TUI fly vliegt het hele jaar door rechtstreeks van Amsterdam naar Curaçao en in het voorjaar, de zomer en herfst direct naar Kreta, Rhodos, Kos en Corfu.",
          "Evet, yıl boyu Amsterdam–Curaçao ve ilkbahar–sonbahar sezonunda Girit, Rodos, Kos ve Korfu'ya direkt uçuşları vardır.",
          "Yes, TUI fly operates year-round nonstop flights to Curaçao and seasonal nonstop flights to Crete, Rhodes, Kos and Corfu.",
        ),
      },
    ],
  },
  {
    slug: "easyjet",
    name: "easyJet",
    iataCodes: ["U2", "EC", "DS"],
    badge: l("easyJet vliegtickets", "easyJet Uçak Biletleri", "easyJet Flights", "easyJet Flüge"),
    metaTitle: l(
      "easyJet vliegtickets vergelijken vanaf Amsterdam Schiphol — Stedentrips & zon",
      "easyJet uçak biletleri — Amsterdam Schiphol'den Londra, Barselona, Roma ve Milano",
      "Compare easyJet flights from Amsterdam Schiphol — City breaks & sun",
      "easyJet Flüge ab Amsterdam Schiphol vergleichen — Städtereisen & Sonne",
    ),
    metaDescription: l(
      "Vergelijk goedkope easyJet vliegtickets vanaf Amsterdam Schiphol (AMS) naar Londen, Barcelona, Milaan, Rome, Lissabon, Venetië, Napels en Praag. Altijd live prijzen.",
      "Amsterdam Schiphol'den (AMS) Londra, Barselona, Milano, Roma, Lizbon, Venedik, Napoli ve Prag'a easyJet uçuşlarını canlı karşılaştır.",
      "Compare cheap easyJet flights from Amsterdam Schiphol (AMS) to London, Barcelona, Milan, Rome, Lisbon, Venice, Naples and Prague.",
      "Vergleiche günstige easyJet Flüge ab Amsterdam Schiphol (AMS) nach London, Barcelona, Mailand, Rom, Lissabon, Venedig und Prag.",
    ),
    h1: l(
      "easyJet vliegtickets vergelijken vanaf Amsterdam Schiphol",
      "Amsterdam Schiphol'den easyJet uçak biletlerini karşılaştır",
      "Compare easyJet flights from Amsterdam Schiphol",
      "easyJet Flüge ab Amsterdam Schiphol vergleichen",
    ),
    lead: l(
      "easyJet heeft een grote basis op Amsterdam Schiphol (AMS) met scherpe directe vluchten naar Londen, Italië, Spanje, Portugal en Oost-Europa. Vergelijk actuele easyJet-tarieven direct naast KLM, Transavia en Vueling.",
      "easyJet, Amsterdam Schiphol'deki (AMS) güçlü ağıyla Londra, İtalya, İspanya, Portekiz ve Orta Avrupa'ya uygun fiyatlı direkt seferler düzenler. Canlı fiyatları KLM, Transavia ve Vueling ile karşılaştır.",
      "easyJet operates a major base at Amsterdam Schiphol (AMS) with affordable nonstop flights to London, Italy, Spain, Portugal and Central Europe. Compare live fares side by side.",
      "easyJet betreibt eine große Basis in Amsterdam Schiphol mit günstigen Direktflügen nach London, Italien, Spanien und Portugal.",
    ),
    hubs: ["AMS", "DUS", "BRU"],
    destinations: ["LHR", "BCN", "MXP", "FCO", "LIS", "VCE", "NAP", "PRG"],
    highlights: [
      {
        title: l("Voordelig vanaf Schiphol zelf", "Doğrudan Schiphol'den ekonomik", "Budget fares right from Schiphol"),
        text: l(
          "In tegenstelling tot Ryanair vliegt easyJet grootschalig direct vanaf Amsterdam Schiphol (AMS) — ideaal als je met de trein naar Schiphol reist.",
          "Ryanair'den farklı olarak easyJet doğrudan Amsterdam Schiphol'den (AMS) geniş bir ağla uçar — trenle ulaşım için idealdir.",
          "Unlike Ryanair, easyJet operates extensively directly from Amsterdam Schiphol (AMS) — ideal for easy train access.",
        ),
      },
      {
        title: l("Ruime gratis kleine tas", "Cömert ücretsiz koltuk altı çanta", "Generous free under-seat bag"),
        text: l(
          "Het standaard easyJet-ticket bevat een kleine tas onder de stoel tot 45×36×20 cm — iets ruimer dan bij Ryanair en Transavia.",
          "Standart easyJet biletinde 45×36×20 cm'ye kadar koltuk altı çanta ücretsizdir — Ryanair ve Transavia'dan biraz daha geniştir.",
          "Standard easyJet fares include an under-seat bag up to 45×36×20 cm — slightly larger than Ryanair and Transavia.",
        ),
      },
      {
        title: l("Top voor Italië & Londen", "İtalya ve Londra için güçlü", "Great for Italy & London"),
        text: l(
          "Vooral naar Londen (Gatwick/Luton), Milaan, Rome, Venetië, Napels en Lissabon biedt easyJet vaak de scherpste directe retourtjes vanaf Amsterdam.",
          "Özellikle Londra (Gatwick/Luton), Milano, Roma, Venedik, Napoli ve Lizbon hatlarında Amsterdam çıkışlı en uygun direkt biletler sıkça easyJet'te çıkar.",
          "Particularly strong on London (Gatwick/Luton), Milan, Rome, Venice, Naples and Lisbon direct from Amsterdam.",
        ),
      },
    ],
    faqs: [
      {
        q: l(
          "Wat zijn de handbagage-afmetingen bij easyJet?",
          "easyJet ücretsiz el bagajı ölçüleri nedir?",
          "What are easyJet's free cabin bag dimensions?",
        ),
        a: l(
          "Gratis inbegrepen is 1 kleine tas onder de stoel van maximaal 45×36×20 cm (max. 15 kg, je moet hem zelf kunnen tillen). Een grote trolley (56×45×25 cm) boek je apart bij.",
          "45×36×20 cm'ye kadar 1 koltuk altı çanta ücretsizdir; 56×45×25 cm büyük kabin valizi ayrı eklenir.",
          "One under-seat bag up to 45×36×20 cm is included free; a larger overhead cabin bag (56×45×25 cm) can be added separately.",
        ),
      },
      {
        q: l(
          "Vanaf welke terminal vertrekt easyJet op Schiphol?",
          "easyJet Schiphol'de hangi terminalden kalkıyor?",
          "Which terminal does easyJet use at Schiphol?",
        ),
        a: l(
          "Op Schiphol vertrekken de meeste easyJet-vluchten doorgaans vanaf de M-pier (low-cost pier, Vertrekhal 3/4). Check op de vertrekdag altijd je boardingpass en de Schiphol-app.",
          "Schiphol'de easyJet uçuşları çoğunlukla M-pier'den (Departure 3/4) kalkar; uçuş günü biniş kartı ve Schiphol uygulamasından kapıyı kontrol et.",
          "At Schiphol, easyJet flights usually depart from the M-pier (Departure Hall 3/4). Always check your boarding pass on the day of travel.",
        ),
      },
    ],
  },
];

export function airlineHubBySlug(slug: string): AirlineHubSpec | null {
  const s = slug.trim().toLowerCase();
  return AIRLINE_HUBS.find((a) => a.slug === s) ?? null;
}

export function getAllAirlineHubSlugs(): AirlineHubSlug[] {
  return AIRLINE_HUBS.map((a) => a.slug);
}
