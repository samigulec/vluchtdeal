"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { readConsent, saveConsent, tagLoaded, type ConsentChoice } from "@/lib/consent";

/**
 * Çerez izni bandı (Google Consent Mode v2). Yalnızca Google etiketi yüklüyken (canlı alan adı) ve henüz seçim
 * yapılmamışsa görünür. Seçim yapılana kadar Analytics ve Ads çerezsiz çalışır (varsayılan: reddedildi).
 */
export function ConsentBanner() {
  const t = useTranslations("common.consent");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (tagLoaded() && readConsent() === null) setOpen(true);
  }, []);

  if (!open) return null;
  const choose = (c: ConsentChoice) => {
    saveConsent(c);
    setOpen(false);
  };

  return (
    <div
      role="region"
      aria-label={t("label")}
      className="fixed inset-x-3 bottom-[84px] z-50 mx-auto flex max-w-[720px] flex-col gap-3 rounded-[24px] border-2 border-solid border-line bg-white p-4 text-ink shadow-search md:bottom-6 md:flex-row md:items-center md:gap-5 md:p-5"
    >
      <p className="m-0 flex-1 text-[15px] leading-[1.45]">
        {t("text")}{" "}
        <Link href="/gizlilik" className="font-extrabold text-primary hover:text-primary-dark">
          {t("more")}
        </Link>
      </p>
      <div className="flex flex-none gap-2">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-[44px] flex-1 cursor-pointer rounded-pill border-0 bg-field px-5 font-display text-base font-semibold text-ink md:flex-none"
        >
          {t("reject")}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-[44px] flex-1 cursor-pointer rounded-pill border-0 bg-primary px-5 font-display text-base font-semibold text-white md:flex-none"
        >
          {t("accept")}
        </button>
      </div>
    </div>
  );
}
