// Rota koridoruna göre sık uçan havayollarının doğrulanmış özet bagaj kuralları tablosu (7 dil).
// Kesin bagaj hakları seçilen bilet paketine göre değiştiğinden ücret uydurulmaz ve alt notta belirtilir.
import { Link } from "@/i18n/navigation";
import { pick, type L } from "@/data/mock/routes";

export type BaggageCorridor = "TR" | "EU" | "MA";

type BaggageRow = {
  airline: string;
  cabin: L;
  checked: L;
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

const COPY = {
  title: {
    TR: l(
      "Bagageregels van maatschappijen naar Turkije",
      "Hollanda–Türkiye havayolları bagaj özeti",
      "Baggage rules on Netherlands–Turkey airlines",
      "Gepäckregeln der Airlines in die Türkei",
      "Règles bagages des compagnies vers la Turquie",
      "Normas de equipaje en vuelos a Turquía",
      "Regole bagagli delle compagnie per la Turchia",
    ),
    EU: l(
      "Handbagage-overzicht van maatschappijen op deze route",
      "Bu rotadaki havayollarının el bagajı özeti",
      "Cabin baggage summary for airlines on this route",
      "Handgepäck-Übersicht der Airlines auf dieser Strecke",
      "Résumé des bagages cabine sur cette liaison",
      "Resumen de equipaje de mano en esta ruta",
      "Riepilogo bagaglio a mano su questa rotta",
    ),
    MA: l(
      "Bagageregels van maatschappijen naar Marokko",
      "Hollanda–Fas havayolları bagaj özeti",
      "Baggage rules on flights to Morocco",
      "Gepäckregeln der Airlines nach Marokko",
      "Règles bagages des compagnies vers le Maroc",
      "Normas de equipaje en vuelos a Marruecos",
      "Regole bagagli per i voli verso il Marocco",
    ),
  },
  colAirline: l("Maatschappij", "Havayolu", "Airline", "Airline", "Compagnie", "Aerolínea", "Compagnia"),
  colCabin: l("Handbagage", "El / kabin bagajı", "Cabin / hand luggage", "Handgepäck", "Bagage cabine", "Equipaje de mano", "Bagaglio a mano"),
  colChecked: l("Ruimbagage", "Kayıtlı bagaj", "Checked luggage", "Aufgabegepäck", "Bagage en soute", "Equipaje facturado", "Bagaglio da stiva"),
  note: l(
    "Bagage hangt af van het gekozen tarief (Light/Basic/Plus); exacte maten en kilo's zie je bij het boeken.",
    "Bagaj hakkı seçilen bilet paketine (Light/Basic/Plus) göre değişir; kesin ölçü ve kg bilgisi satın alma adımında satıcıda gösterilir.",
    "Allowances depend on the fare bundle (Light/Basic/Plus); exact dimensions and weights are confirmed at checkout.",
    "Freigepäck hängt vom Tarif ab; genaue Maße und Gewichte werden bei der Buchung bestätigt.",
    "La franchise dépend du tarif choisi ; les dimensions exactes sont confirmées au paiement.",
    "La franquicia depende de la tarifa; las medidas exactas se confirman al reservar.",
    "La franchigia dipende dalla tariffa; dimensioni e chili esatti sono confermati al checkout.",
  ),
  guideBaggage: l(
    "Volledige handbagage-gids bekijken →",
    "Tam el bagajı rehberini incele →",
    "Read the full cabin baggage guide →",
    "Vollständigen Handgepäck-Ratgeber lesen →",
  ),
  guideAirports: l(
    "Luchthavens vergelijken (AMS · EIN · RTM · DUS) →",
    "Havalimanlarını karşılaştır (AMS · EIN · RTM · DUS) →",
    "Compare Dutch & nearby airports →",
    "Flughäfen vergleichen (AMS · EIN · RTM · DUS) →",
  ),
};

const TR_ROWS: BaggageRow[] = [
  {
    airline: "Turkish Airlines",
    cabin: l(
      "8 kg handbagage (55×40×23 cm) + 4 kg persoonlijk item",
      "8 kg kabin (55×40×23 cm) + 4 kg kişisel eşya",
      "8 kg cabin (55×40×23 cm) + 4 kg personal item",
      "8 kg Handgepäck (55×40×23 cm) + 4 kg persönlicher Gegenstand",
    ),
    checked: l(
      "Extra bij EcoFly; 20–30 kg inbegrepen bij ExtraFly/PrimeFly",
      "EcoFly'da ek ücretli; ExtraFly/PrimeFly'da 20–30 kg dahil",
      "Extra on EcoFly; 20–30 kg included on ExtraFly/PrimeFly",
      "Aufpreis bei EcoFly; 20–30 kg bei ExtraFly/PrimeFly",
    ),
  },
  {
    airline: "Pegasus",
    cabin: l(
      "Light: 3 kg onder stoel (40×30×15 cm); Saver: 8 kg trolley",
      "Light'ta 3 kg koltuk altı (40×30×15 cm); Saver'da 8 kg kabin",
      "Light: 3 kg under-seat (40×30×15 cm); Saver: 8 kg cabin",
      "Light: 3 kg unter Sitz (40×30×15 cm); Saver: 8 kg Kabine",
    ),
    checked: l(
      "Niet inbegrepen bij Light; 20 kg bij Saver/Plus",
      "Light'ta hariç; Saver/Plus paketlerde 20 kg dahil",
      "Excluded on Light; 20 kg included on Saver/Plus",
      "Bei Light gegen Aufpreis; 20 kg bei Saver/Plus",
    ),
  },
  {
    airline: "AJet",
    cabin: l(
      "Basic: 4 kg persoonlijk item; EcoJet+: 8 kg handbagage",
      "Basic'te 4 kg kişisel eşya; EcoJet+ paketlerde 8 kg kabin",
      "Basic: 4 kg personal item; EcoJet+: 8 kg cabin bag",
      "Basic: 4 kg persönlicher Gegenstand; EcoJet+: 8 kg Kabine",
    ),
    checked: l(
      "Niet bij Basic; 20 kg ruimbagage bij EcoJet/Flex",
      "Basic'te hariç; EcoJet/Flex'te 20 kg kayıtlı bagaj dahil",
      "Excluded on Basic; 20 kg checked included on EcoJet/Flex",
      "Nicht bei Basic; 20 kg Aufgabegepäck bei EcoJet/Flex",
    ),
  },
  {
    airline: "SunExpress",
    cabin: l(
      "SunLight: 4 kg onder stoel; SunEco+: 8 kg handbagage",
      "SunLight'ta 4 kg koltuk altı; SunEco+ paketlerde 8 kg kabin",
      "SunLight: 4 kg under-seat; SunEco+: 8 kg cabin bag",
      "SunLight: 4 kg unter Sitz; SunEco+: 8 kg Handgepäck",
    ),
    checked: l(
      "Niet bij SunLight; 20–25 kg inbegrepen bij SunEco/Classic",
      "SunLight'ta hariç; SunEco/Classic'te 20–25 kg dahil",
      "Excluded on SunLight; 20–25 kg included on SunEco/Classic",
      "Nicht bei SunLight; 20–25 kg bei SunEco/Classic",
    ),
  },
  {
    airline: "Corendon",
    cabin: l(
      "Eco: 40×30×20 cm onder stoel; Flex: 8 kg trolley in bagagevak",
      "Eco'da 40×30×20 cm koltuk altı; Flex'te 8 kg üst dolap",
      "Eco: 40×30×20 cm under-seat; Flex: 8 kg overhead cabin",
      "Eco: 40×30×20 cm unter Sitz; Flex: 8 kg Kabinengepäck",
    ),
    checked: l(
      "Bijboeken bij Eco; 20–30 kg bij Flex/Premium",
      "Eco'da ek ücretli; Flex/Premium paketlerde 20–30 kg",
      "Extra on Eco; 20–30 kg on Flex/Premium",
      "Zubuchbar bei Eco; 20–30 kg bei Flex/Premium",
    ),
  },
  {
    airline: "Transavia",
    cabin: l(
      "Basic: 40×30×20 cm onder stoel; 10 kg trolley bijboeken",
      "Basic'te 40×30×20 cm koltuk altı; kabin bavulu (10 kg) ek",
      "Basic: 40×30×20 cm under-seat; 10 kg cabin trolley extra",
      "Basic: 40×30×20 cm unter Sitz; 10 kg Trolley gegen Aufpreis",
    ),
    checked: l(
      "Niet bij Basic; 20 kg bij Plus, 30 kg bij Max",
      "Basic'te hariç; Plus'ta 20 kg, Max'ta 30 kg dahil",
      "Excluded on Basic; 20 kg on Plus, 30 kg on Max",
      "Nicht bei Basic; 20 kg bei Plus, 30 kg bei Max",
    ),
  },
];

const EU_ROWS: BaggageRow[] = [
  {
    airline: "KLM",
    cabin: l(
      "55×35×25 cm trolley + kleine tas (samen max. 12 kg inbegrepen)",
      "55×35×25 cm kabin valizi + küçük çanta (toplam 12 kg dahil)",
      "55×35×25 cm cabin bag + personal item (12 kg combined included)",
      "55×35×25 cm Trolley + kleine Tasche (zusammen max. 12 kg)",
    ),
    checked: l(
      "Bijboeken bij Light; 23 kg inbegrepen bij Standard/Flex",
      "Light'ta ek ücretli; Standard/Flex paketlerde 23 kg dahil",
      "Extra on Light; 23 kg included on Standard/Flex",
      "Bei Light zubuchbar; 23 kg bei Standard/Flex",
    ),
  },
  {
    airline: "Transavia",
    cabin: l(
      "Gratis kleine tas (40×30×20 cm) onder stoel; trolley (10 kg) apart",
      "Ücretsiz koltuk altı çanta (40×30×20 cm); 10 kg kabin valizi ek",
      "Free under-seat bag (40×30×20 cm); 10 kg cabin trolley extra",
      "Kleine Tasche (40×30×20 cm) gratis; 10 kg Trolley gegen Aufpreis",
    ),
    checked: l(
      "Niet bij Basic; 20 kg bij Plus, 30 kg bij Max",
      "Basic'te hariç; Plus'ta 20 kg, Max'ta 30 kg dahil",
      "Excluded on Basic; 20 kg on Plus, 30 kg on Max",
      "Nicht bei Basic; 20 kg bei Plus, 30 kg bei Max",
    ),
  },
  {
    airline: "Ryanair",
    cabin: l(
      "Gratis kleine tas (40×20×25 cm) onder stoel; 10 kg trolley met Priority",
      "Ücretsiz koltuk altı çanta (40×20×25 cm); 10 kg kabin Priority ile",
      "Free under-seat bag (40×20×25 cm); 10 kg cabin bag with Priority",
      "Kleine Tasche (40×20×25 cm) gratis; 10 kg Trolley mit Priority",
    ),
    checked: l(
      "Apart bij te boeken (10 kg of 20 kg koffer)",
      "10 kg veya 20 kg uçak altı valiz ayrıca eklenir",
      "Optional add-on (10 kg or 20 kg checked bag)",
      "Optional zubuchbar (10 kg oder 20 kg Koffer)",
    ),
  },
  {
    airline: "easyJet",
    cabin: l(
      "Gratis tas onder stoel (45×36×20 cm); grote trolley (56×45×25 cm) apart",
      "Ücretsiz koltuk altı çanta (45×36×20 cm); büyük kabin valizi ek",
      "Free under-seat bag (45×36×20 cm); large cabin bag (56×45×25 cm) extra",
      "Tasche unter Sitz (45×36×20 cm) gratis; großer Trolley extra",
    ),
    checked: l(
      "Apart bij te boeken (15 kg of 23 kg ruimbagage)",
      "15 kg veya 23 kg uçak altı bagaj ayrıca eklenir",
      "Optional add-on (15 kg or 23 kg checked bag)",
      "Optional zubuchbar (15 kg oder 23 kg Aufgabegepäck)",
    ),
  },
  {
    airline: "Vueling",
    cabin: l(
      "Basic: kleine tas (40×20×30 cm) onder stoel; 10 kg trolley bij Optima/TimeFlex",
      "Basic'te 40×20×30 cm koltuk altı; 10 kg kabin Optima/TimeFlex ile",
      "Basic: under-seat bag (40×20×30 cm); 10 kg cabin bag on Optima/TimeFlex",
      "Basic: kleine Tasche (40×20×30 cm); 10 kg Trolley bei Optima/TimeFlex",
    ),
    checked: l(
      "Apart bij Basic; 25 kg koffer inbegrepen bij Optima",
      "Basic'te hariç; Optima paketinde 25 kg valiz dahil",
      "Extra on Basic; 25 kg checked bag included on Optima",
      "Bei Basic extra; 25 kg Koffer bei Optima inklusive",
    ),
  },
];

const MA_ROWS: BaggageRow[] = [
  {
    airline: "Transavia",
    cabin: l(
      "Gratis kleine tas (40×30×20 cm) onder stoel; 10 kg trolley bijboeken",
      "Ücretsiz 40×30×20 cm koltuk altı; 10 kg kabin valizi ek",
      "Free under-seat bag (40×30×20 cm); 10 kg cabin trolley extra",
    ),
    checked: l(
      "Niet bij Basic; 20 kg bij Plus, 30 kg bij Max",
      "Basic'te hariç; Plus'ta 20 kg, Max'ta 30 kg dahil",
      "Excluded on Basic; 20 kg on Plus, 30 kg on Max",
    ),
  },
  {
    airline: "Royal Air Maroc",
    cabin: l(
      "10 kg handbagage (55×40×25 cm) + klein persoonlijk item",
      "10 kg kabin valizi (55×40×25 cm) + küçük kişisel eşya",
      "10 kg cabin bag (55×40×25 cm) + small personal item",
    ),
    checked: l(
      "Afhankelijk van tarief; standaard vaak 23 kg inbegrepen op Eco Essential",
      "Tarifeye göre değişir; Eco Essential'da genelde 23 kg dahil",
      "Fare dependent; Eco Essential typically includes 23 kg checked bag",
    ),
  },
  {
    airline: "Ryanair",
    cabin: l(
      "Gratis kleine tas (40×20×25 cm) onder stoel; trolley met Priority",
      "Ücretsiz 40×20×25 cm koltuk altı; kabin valizi Priority ile",
      "Free under-seat bag (40×20×25 cm); cabin trolley with Priority",
    ),
    checked: l(
      "Apart bij te boeken (10 kg of 20 kg ruimbagage)",
      "10 kg veya 20 kg kayıtlı bagaj ayrıca eklenir",
      "Optional add-on (10 kg or 20 kg checked bag)",
    ),
  },
  {
    airline: "TUI fly",
    cabin: l(
      "Kleine tas (40×30×20 cm) onder stoel standaard; grote trolley apart",
      "40×30×20 cm koltuk altı standart; büyük kabin valizi ek",
      "Under-seat bag (40×30×20 cm) included; large cabin trolley extra",
    ),
    checked: l(
      "Los bij te boeken (20 kg / 25 kg ruimbagage)",
      "20 kg / 25 kg uçak altı bagaj ayrıca eklenir",
      "Optional add-on (20 kg / 25 kg checked luggage)",
    ),
  },
];

const ROWS_BY_CORRIDOR: Record<BaggageCorridor, BaggageRow[]> = {
  TR: TR_ROWS,
  EU: EU_ROWS,
  MA: MA_ROWS,
};

export function AirlineBaggageTable({ locale, corridor = "TR" }: { locale: string; corridor?: BaggageCorridor }) {
  const rows = ROWS_BY_CORRIDOR[corridor];
  return (
    <section aria-labelledby="baggage-guide-title" className="flex flex-col gap-4 rounded-[30px] bg-field p-6 md:p-8">
      <div className="flex flex-col gap-1">
        <h2 id="baggage-guide-title" className="m-0 font-display text-[26px] font-bold text-ink">
          {pick(COPY.title[corridor], locale)}
        </h2>
        <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.note, locale)}</p>
      </div>

      <div className="overflow-x-auto rounded-[22px] bg-white">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-0 border-b-2 border-solid border-line text-xs font-extrabold uppercase tracking-wide text-muted">
              <th className="px-4 py-3">{pick(COPY.colAirline, locale)}</th>
              <th className="px-4 py-3">{pick(COPY.colCabin, locale)}</th>
              <th className="px-4 py-3">{pick(COPY.colChecked, locale)}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.airline} className="border-0 border-b border-solid border-line/70 last:border-b-0">
                <td className="whitespace-nowrap px-4 py-3 font-display text-[15px] font-bold text-ink">{row.airline}</td>
                <td className="px-4 py-3 font-semibold text-ink-soft">{pick(row.cabin, locale)}</td>
                <td className="px-4 py-3 font-semibold text-muted">{pick(row.checked, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href={{ pathname: "/rehber/[konu]", params: { konu: "handbagage-regels" } }}
          className="inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-primary no-underline transition-colors hover:border-primary"
        >
          {pick(COPY.guideBaggage, locale)}
        </Link>
        <Link
          href={{ pathname: "/rehber/[konu]", params: { konu: "luchthavens-vergelijken" } }}
          className="inline-flex min-h-[40px] items-center rounded-pill border-2 border-solid border-line bg-white px-4 py-1.5 text-sm font-extrabold text-ink no-underline transition-colors hover:border-primary hover:text-primary"
        >
          {pick(COPY.guideAirports, locale)}
        </Link>
      </div>
    </section>
  );
}
