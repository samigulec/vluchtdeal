import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { cityByCode } from "@/data/airports";
import { pick, type L } from "@/data/mock/routes";
import { Price } from "../Price";
import { ArrowRight } from "../icons";
import { routeSlugsForCodes } from "@/lib/route-data";
import { searchHref } from "@/lib/search";

const UI = {
  fromLabel: {
    nl: "vanaf",
    tr: "başlayan",
    en: "from",
    de: "ab",
    fr: "dès",
    es: "desde",
    it: "da",
  } satisfies L,
  topDeal: {
    nl: "Topdeal",
    tr: "En ucuz",
    en: "Top deal",
    de: "Top-Deal",
    fr: "Bon plan",
    es: "Chollo",
    it: "Offerta",
  } satisfies L,
};

/** Popüler rota bağlantıları: gerçek canlı en düşük fiyat + en ucuz 2 rotaya rozet ile rota sayfasına gider. */
export async function PopularRoutes({
  routes,
  dates,
  prices = {},
}: {
  routes: [string, string][];
  dates: Record<string, { date: string; returnDate: string }>;
  prices?: Record<string, number>;
}) {
  const t = await getTranslations("home.routes");
  const locale = await getLocale();

  const cheapestKeys = new Set(
    routes
      .map(([from, to]) => {
        const key = `${from}>${to}`;
        const p = prices[key];
        return typeof p === "number" && p > 0 ? { key, p } : null;
      })
      .filter((x): x is { key: string; p: number } => Boolean(x))
      .sort((a, b) => a.p - b.p)
      .slice(0, 2)
      .map((x) => x.key),
  );

  return (
    <section id="rotalar" className="mx-auto flex max-w-page flex-col gap-5 px-4 pt-14 md:px-6 md:pt-[88px]">
      <h2 className="m-0 font-display text-[32px] font-bold md:text-[40px]">{t("title")}</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(310px,100%),1fr))] gap-3">
        {routes.map(([from, to]) => {
          const key = `${from}>${to}`;
          const slugs = routeSlugsForCodes(from, to);
          const href = slugs
            ? ({ pathname: "/ucuslar/[nereden]/[nereye]", params: slugs } as const)
            : searchHref({ from, to, ...dates[key] });
          const priceTry = prices[key];
          const isTop = cheapestKeys.has(key);
          const fromCode = from.replace(/^city:/i, "").toUpperCase();
          const toCode = to.replace(/^city:/i, "").toUpperCase();
          return (
            <Link
              key={key}
              href={href}
              className="group box-border flex min-h-[76px] items-center justify-between gap-3 rounded-[22px] border-2 border-solid border-line bg-white px-5 py-3.5 text-ink no-underline transition-colors hover:border-primary"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-pill bg-field px-2.5 py-0.5 text-[11px] font-extrabold text-muted">
                    {fromCode} → {toCode}
                  </span>
                  {isTop && (
                    <span className="rounded-pill bg-green-soft px-2.5 py-0.5 text-[11px] font-extrabold text-green-text">
                      {pick(UI.topDeal, locale)}
                    </span>
                  )}
                </div>
                <span className="truncate font-display text-[17px] font-bold text-ink">
                  {cityByCode(from, locale)} → {cityByCode(to, locale)}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                {typeof priceTry === "number" && priceTry > 0 && (
                  <div className="flex flex-col items-end text-right">
                    <span className="text-[11px] font-bold leading-none text-muted">{pick(UI.fromLabel, locale)}</span>
                    <span className="font-display text-[20px] font-bold leading-tight text-coral-vivid">
                      <Price amount={priceTry} />
                    </span>
                  </div>
                )}
                <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary">
                  <ArrowRight />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
