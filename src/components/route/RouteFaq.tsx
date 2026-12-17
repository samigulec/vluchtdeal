import { getTranslations } from "next-intl/server";
import { marketById, resolveMarket } from "@/config/markets";
import { cityByCode, findAirport } from "@/data/airports";
import { pick } from "@/data/mock/routes";
import { formatPrice } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { formatDayShort, minsParts } from "@/lib/dates";
import { asLocale, intlLocale } from "@/lib/intl";
import type { RoutePageView } from "@/lib/route-data";
import { safeJsonLd } from "@/lib/seo";
import { ablative, dative } from "@/lib/tr-suffix";
import { Price } from "../Price";

type Item = { q: string; a: React.ReactNode; text: string };

/**
 * Rota SSS'si: yalnızca sayfadaki gerçek veriden (en düşük fiyat, aylık fiyatlar, süre, havayolları,
 * havalimanları, saat farkı) üretilir; veri yoksa ilgili soru gösterilmez. FAQPage yapısal verisi de
 * aynı metinle verilir (arama motorları ve yapay zekâ asistanları için net cevaplar).
 */
export async function RouteFaq({ route, locale }: { route: RoutePageView; locale: string }) {
  const t = await getTranslations("route.faq");
  const tf = await getTranslations("route.facts");
  const rates = await getRates();
  const loc = intlLocale(locale);
  const cur = marketById(resolveMarket(null, null, asLocale(locale))).currency;
  const str = (amount: number) => formatPrice(amount, cur, loc, rates);
  const priceTag = (amount: number) => () => (
    <strong className="text-ink">
      <Price amount={amount} />
    </strong>
  );

  const from = cityByCode(route.from.searchCode, locale);
  const to = cityByCode(route.to.searchCode, locale);
  const n = { from, to, fromAbl: ablative(from), toDat: dative(to) };
  const monthName = (ym: string) =>
    new Intl.DateTimeFormat(loc, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${ym}-15T12:00:00Z`));

  const items: Item[] = [];

  if (route.minPrice !== null && route.live) {
    const key = route.latestSeenAt ? "aPriceSeen" : "aPrice";
    const date = route.latestSeenAt ? formatDayShort(route.latestSeenAt, loc) : "";
    items.push({
      q: t("qPrice", n),
      a: t.rich(key, { ...n, date, price: priceTag(route.minPrice) }),
      text: t.markup(key, { ...n, date, price: () => str(route.minPrice!) }),
    });
  }

  const known = route.months.filter((m): m is typeof m & { price: number } => m.price !== null);
  if (route.live && known.length >= 3) {
    const sorted = [...known].sort((a, b) => a.price - b.price);
    const cheap = sorted[0];
    const dear = sorted[sorted.length - 1];
    if (dear.price > cheap.price) {
      const vals = { ...n, month: monthName(cheap.ym), dearMonth: monthName(dear.ym) };
      items.push({
        q: t("qMonth", n),
        a: t.rich("aMonth", { ...vals, price: priceTag(cheap.price), dearPrice: priceTag(dear.price) }),
        text: t.markup("aMonth", { ...vals, price: () => str(cheap.price), dearPrice: () => str(dear.price) }),
      });
    }
  }

  if (route.directMins > 0) {
    const key = route.isEstimatedDuration ? "aDurationEst" : "aDurationDirect";
    const txt = t(key, { ...n, ...minsParts(route.directMins, true) });
    items.push({ q: t("qDuration", n), a: txt, text: txt });
  }

  if (route.airlines && route.live) {
    const txt = t("aAirlines", { ...n, airlines: route.airlines });
    items.push({ q: t("qAirlines", n), a: txt, text: txt });
  }

  const airportNames = route.airports.length
    ? route.airports.map((a) => `${pick(a.name, locale)} (${a.code})`).join(", ")
    : route.to.airportCode
      ? `${findAirport(route.to.airportCode)?.name ?? route.to.airportCode} (${route.to.airportCode})`
      : "";
  if (airportNames) {
    const txt = t("aAirports", { ...n, airports: airportNames });
    items.push({ q: t("qAirports", n), a: txt, text: txt });
  }

  let diff: string;
  if (route.timeDiff.kind === "custom") diff = pick(route.timeDiff.label, locale);
  else if (route.timeDiff.kind === "same") diff = tf("timeDiffSame");
  else if (route.timeDiff.kind === "fixed") diff = tf("timeDiffFixed", { diff: route.timeDiff.diff });
  else diff = tf("timeDiffSeasonal", { summer: route.timeDiff.summer, winter: route.timeDiff.winter });
  {
    const txt = t("aTimeDiff", { ...n, diff });
    items.push({ q: t("qTimeDiff", n), a: txt, text: txt });
  }

  if (items.length < 2) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.text },
    })),
  };

  return (
    <section className="flex flex-col gap-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }} />
      <h2 className="m-0 font-display text-[36px] font-bold">{t("title", n)}</h2>
      <div className="flex flex-col gap-3">
        {items.map((it, idx) => (
          <details key={idx} open={idx < 2} className="rounded-[22px] border-2 border-solid border-line bg-white px-5 py-4">
            <summary className="cursor-pointer font-display text-[18px] font-semibold text-ink">{it.q}</summary>
            <p className="mb-0 mt-2 text-[15px] font-semibold leading-relaxed text-muted">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
