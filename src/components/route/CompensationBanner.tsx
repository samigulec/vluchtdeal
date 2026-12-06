// Havayolu sayfaları ve seyahat rehberlerinde bağlamsal EU 261/2004 rötar/iptal tazminat kutusu (Compensair).
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { compensationPartnerUrl, isAffiliate } from "@/config/affiliate";
import { pick, type L } from "@/data/mock/routes";
import { Link } from "@/i18n/navigation";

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
  eyebrow: l("EU-vergoeding · EG 261/2004", "AB 261/2004 yasal hak", "EU 261/2004 rights", "EU-Fluggastrechte"),
  titleGeneric: l(
    "Vlucht vertraagd of geannuleerd? Check tot €600 vergoeding",
    "Uçuşun rötar mı yaptı veya iptal mi oldu? €600'ya kadar tazminat",
    "Flight delayed or cancelled? Check up to €600 compensation",
    "Flug verspätet oder annulliert? Bis zu 600 € Entschädigung prüfen",
  ),
  titleAirline: l(
    "Vertraging of annulering gehad met {airline}?",
    "{airline} uçuşun rötar mı yaptı veya iptal mi oldu?",
    "Delayed or cancelled flight with {airline}?",
    "Verspätung oder Annullierung mit {airline}?",
  ),
  body: l(
    "Kwam je vlucht 3 uur of meer te laat aan (tot 3 jaar terug)? Dan heb je vaak recht op €250 tot €600 per passagier — gratis check op basis van no cure, no pay.",
    "Uçuşun varışa 3 saat veya daha fazla geciktiyse (son 3 yıl dahil) kişi başı €250–€600 arası tazminat hakkın olabilir — kontrol ücretsiz, yalnızca kazanınca komisyon.",
    "If your EU flight arrived 3+ hours late (up to 3 years ago), you may be owed €250–€600 per passenger — free eligibility check, no-win-no-fee.",
    "Kam dein EU-Flug 3+ Stunden zu spät an, stehen dir oft 250–600 € pro Person zu — kostenloser Check, nur im Erfolgsfall Gebühr.",
  ),
  ctaDirect: l("Gratis vergoeding checken →", "Ücretsiz tazminat kontrolü →", "Check eligibility free →", "Anspruch kostenlos prüfen →"),
  ctaGuide: l("Lees je rechten →", "Haklarını incele →", "Read your rights →", "Rechte lesen →"),
  guideLink: l("Uitleg over EG 261/2004", "AB 261/2004 rehberi", "About EU 261/2004", "Über EU 261/2004"),
  partnerNote: l(
    "Partnerlink (Compensair): gratis check, alleen kosten bij succesvolle claim.",
    "Ortaklık bağlantısı (Compensair): ücretsiz kontrol, sadece onaylanan tazminatta komisyon.",
    "Partner link (Compensair): free check, commission only on successful claim.",
    "Partnerlink (Compensair): kostenloser Check, Gebühr nur bei Erfolg.",
  ),
};

export function CompensationBanner({
  locale,
  placement,
  airlineName,
  showGuideLink = true,
}: {
  locale: string;
  placement: string;
  airlineName?: string;
  showGuideLink?: boolean;
}) {
  if (!isAffiliate()) return null;
  const compUrl = compensationPartnerUrl({ city: airlineName ?? "Nederland", iata: "AMS", locale });
  if (!compUrl && !showGuideLink) return null;

  const title = airlineName
    ? pick(COPY.titleAirline, locale).replaceAll("{airline}", airlineName)
    : pick(COPY.titleGeneric, locale);

  return (
    <section
      data-testid="compensation-banner"
      className="flex flex-col justify-between gap-5 rounded-[30px] border-2 border-solid border-primary/20 bg-sky p-5 md:flex-row md:items-center md:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <img
          src="/images/visuals/flight-compensation.webp"
          alt=""
          width={720}
          height={405}
          loading="lazy"
          decoding="async"
          className="hidden aspect-[16/9] w-[164px] flex-none rounded-[18px] bg-white object-cover shadow-sm sm:block"
        />
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-pill bg-white px-3 py-1 text-xs font-extrabold text-primary">
            <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            {pick(COPY.eyebrow, locale)}
          </span>
          <h2 className="m-0 font-display text-[22px] font-bold leading-snug text-ink md:text-[25px]">{title}</h2>
          <p className="m-0 max-w-[600px] text-sm font-semibold leading-relaxed text-muted">{pick(COPY.body, locale)}</p>
          {compUrl && <p className="m-0 text-xs font-semibold text-muted">{pick(COPY.partnerNote, locale)}</p>}
        </div>
      </div>

      <div className="flex flex-none flex-wrap items-center gap-2.5">
        {compUrl ? (
          <>
            <TrackedExternalLink
              href={compUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              eventName="compensation_click"
              eventParams={{ placement, airline: airlineName, locale }}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-pill bg-primary px-6 font-display text-[15px] font-semibold text-white no-underline hover:bg-primary-dark"
            >
              {pick(COPY.ctaDirect, locale)}
            </TrackedExternalLink>
            {showGuideLink && (
              <Link
                href={{ pathname: "/rehber/[konu]", params: { konu: "vlucht-vertraagd-vergoeding" } }}
                prefetch={false}
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-pill border-2 border-solid border-line bg-white px-4 text-xs font-extrabold text-ink no-underline hover:border-primary hover:text-primary"
              >
                {pick(COPY.guideLink, locale)}
              </Link>
            )}
          </>
        ) : (
          <Link
            href={{ pathname: "/rehber/[konu]", params: { konu: "vlucht-vertraagd-vergoeding" } }}
            prefetch={false}
            className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-pill bg-primary px-6 font-display text-[15px] font-semibold text-white no-underline hover:bg-primary-dark"
          >
            {pick(COPY.ctaGuide, locale)}
          </Link>
        )}
      </div>
    </section>
  );
}
