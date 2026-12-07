"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { formatDayShort, monthNames } from "@/lib/dates";
import { intlLocale } from "@/lib/intl";
import type { MonthPoint } from "@/lib/route-data";
import { addDays, searchHref, todayIso } from "@/lib/search";
import { useCurrency } from "../CurrencyProvider";

export function MonthlyPrices({
  months,
  defaultMonth,
  fromCode,
  toCode,
  live,
  minDate,
}: {
  months: MonthPoint[];
  defaultMonth: number;
  fromCode: string;
  toCode: string;
  live: boolean;
  /** Geçmiş tarihli arama linki üretmemek için sunucudan gelen en erken kalkış tarihi (YYYY-MM-DD). */
  minDate?: string;
}) {
  const t = useTranslations("route.monthly");
  const tr = useTranslations("route");
  const { fmt, fmtShort } = useCurrency();

  // İçinde bulunulan aydan başlayarak kronolojik sırala (ör. Ara → Oca → Şub ... Kas)
  const ordered = useMemo(() => [...months].sort((a, b) => a.ym.localeCompare(b.ym)), [months]);
  const initialYm = useMemo(
    () => ordered.find((m) => m.month === defaultMonth)?.ym ?? ordered[0]?.ym ?? "",
    [ordered, defaultMonth],
  );
  const [selectedYm, setSelectedYm] = useState(initialYm);

  const loc = intlLocale(useLocale());
  const names = monthNames(loc, "long");
  const short = monthNames(loc, "short");

  const known = ordered.map((m) => m.price).filter((p): p is number => p !== null);
  const max = known.length ? Math.max(...known) : 0;
  const min = known.length ? Math.min(...known) : 0;

  const selected = ordered.find((m) => m.ym === selectedYm) ?? ordered[0];
  const selectedMonthIdx = selected?.month ?? defaultMonth;
  const selectedPrice = selected?.price ?? null;
  const diff = selectedPrice !== null ? selectedPrice - min : null;
  const floorDate = minDate ?? addDays(todayIso(), 3);
  const rawDate = selected?.date ?? (selected?.ym ? `${selected.ym}-10` : floorDate);
  const safeDate = rawDate < floorDate ? floorDate : rawDate;
  const safeReturn =
    selected?.returnDate && selected.returnDate > safeDate
      ? selected.returnDate
      : selected?.date && safeDate === selected.date
        ? undefined
        : addDays(safeDate, 7);
  const monthSearchHref = searchHref({
    from: fromCode,
    to: toCode,
    date: safeDate,
    returnDate: safeReturn,
  });

  return (
    <section className="flex flex-col gap-[18px]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-[2px]">
          <h2 className="m-0 font-display text-[32px] font-bold md:text-[36px]">{t("title")}</h2>
          <span className="font-semibold text-muted">{t("subtitle")}</span>
        </div>
        <div aria-live="polite" className="flex min-w-[264px] flex-col gap-1 rounded-[22px] border-2 border-solid border-line bg-field px-5 py-3.5">
          <span className="text-sm font-extrabold text-muted">
            {names[selectedMonthIdx]} {selected?.ym?.slice(0, 4)}
          </span>
          {selectedPrice !== null ? (
            <>
              <span className="font-display text-[28px] font-bold leading-[1.15] text-ink">{fmt(selectedPrice)}</span>
              <span className="text-sm font-bold text-green-text">
                {diff === 0 ? t("cheapest") : t("diff", { price: fmt(diff ?? 0) })}
              </span>
              {live && selected?.seenAt && (
                <span className="text-xs font-semibold text-muted">
                  {tr("seenOn", { date: formatDayShort(selected.seenAt, loc) })}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="font-display text-[22px] font-bold leading-[1.2] text-ink">{t("checkPrice")}</span>
              <span className="text-sm font-semibold text-muted">{t("noData")}</span>
            </>
          )}
          <Link
            href={monthSearchHref}
            className="mt-1.5 inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-pill bg-primary px-4 py-1.5 font-display text-sm font-semibold text-white no-underline transition-colors hover:bg-primary-dark"
          >
            {t("searchMonth")} →
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto rounded-[30px] border-2 border-solid border-line bg-white px-5 pb-4 pt-6">
        <div
          role="radiogroup"
          aria-label={t("groupLabel")}
          className="grid h-[220px] min-w-[600px] grid-cols-[repeat(12,minmax(44px,1fr))] items-end gap-[10px]"
        >
          {ordered.map((m) => {
            const sel = selected?.ym === m.ym;
            const v = m.price;
            const hasPrice = v !== null && max > 0;
            const color = !hasPrice
              ? sel
                ? "border-2 border-dashed border-primary bg-sky"
                : "border-2 border-dashed border-line bg-field/70"
              : sel
                ? "bg-primary"
                : v === min
                  ? "bg-sun"
                  : "bg-blue-soft-light";
            const height = hasPrice ? Math.max(26, Math.round((v / max) * 148)) : 20;
            return (
              <button
                key={m.ym}
                type="button"
                role="radio"
                aria-checked={sel}
                aria-label={hasPrice ? t("aria", { month: names[m.month], price: fmt(v) }) : t("ariaEmpty", { month: names[m.month] })}
                onClick={() => setSelectedYm(m.ym)}
                className="flex h-full cursor-pointer flex-col items-center justify-end gap-2 border-0 bg-transparent p-0 text-ink"
              >
                <span className={`text-[12px] font-extrabold ${hasPrice ? (sel ? "text-primary" : "text-ink") : "inline-flex h-5 w-5 items-center justify-center rounded-full bg-field text-[11px] text-muted"}`}>
                  {hasPrice ? fmtShort(v) : "?"}
                </span>
                <span
                  className={`box-border w-full max-w-[48px] rounded-[14px_14px_6px_6px] transition-colors ${color}`}
                  style={{ height }}
                />
                <span className={`text-sm font-extrabold ${sel ? "text-primary" : "text-ink"}`}>{short[m.month]}</span>
              </button>
            );
          })}
        </div>
      </div>
      <span className="text-sm font-semibold text-muted">{live ? t("noteLive") : t("note")}</span>
    </section>
  );
}
