"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type CountryOption = {
  id: number;
  defaultCity?: number;
  label: { nl: string; tr: string; en: string; de: string; fr: string; es: string; it: string };
};

const COUNTRIES: CountryOption[] = [
  { id: 109, defaultCity: 141121, label: { nl: "Turkije", tr: "Türkiye", en: "Turkey", de: "Türkei", fr: "Turquie", es: "Turquía", it: "Turchia" } },
  { id: 35, label: { nl: "Spanje", tr: "İspanya", en: "Spain", de: "Spanien", fr: "Espagne", es: "España", it: "Spagna" } },
  { id: 17, label: { nl: "Portugal", tr: "Portekiz", en: "Portugal", de: "Portugal", fr: "Portugal", es: "Portugal", it: "Portogallo" } },
  { id: 18, label: { nl: "Griekenland", tr: "Yunanistan", en: "Greece", de: "Griechenland", fr: "Grèce", es: "Grecia", it: "Grecia" } },
  { id: 13, label: { nl: "Italië", tr: "İtalya", en: "Italy", de: "Italien", fr: "Italie", es: "Italia", it: "Italia" } },
  { id: 99, label: { nl: "Marokko", tr: "Fas", en: "Morocco", de: "Marokko", fr: "Maroc", es: "Marruecos", it: "Marocco" } },
  { id: 14, label: { nl: "Dubai / VAE", tr: "Dubai / BAE", en: "Dubai / UAE", de: "Dubai / VAE", fr: "Dubaï / EAU", es: "Dubái / EAU", it: "Dubai / EAU" } },
];

const SUPPORTED_LANGS = new Set(["nl", "tr", "en", "de", "fr", "es", "it"]);

const COUNTRY_PROMPT = {
  nl: "Kies je vakantieland:",
  tr: "Araç kiralayacağın ülkeyi seç:",
  en: "Choose your destination country:",
  de: "Wähle dein Reiseland:",
  fr: "Choisis ton pays de destination :",
  es: "Elige tu país de destino:",
  it: "Scegli il paese di destinazione:",
} as const;

type LangKey = keyof typeof COUNTRY_PROMPT;
const pickLang = (loc: string): LangKey => (loc in COUNTRY_PROMPT ? (loc as LangKey) : "nl");

function buildWidgetUrl(baseSrc: string, country: CountryOption, locale: string): string {
  try {
    const u = new URL(baseSrc);
    // Sadece Localrent Travelpayouts widget'ı (promo_id=4322) için temiz stil, dil ve ülke parametrelerini ayarla
    if (u.searchParams.get("promo_id") === "4322") {
      u.searchParams.set("country", String(country.id));
      if (country.defaultCity) u.searchParams.set("city", String(country.defaultCity));
      else u.searchParams.delete("city");
      u.searchParams.set("lang", SUPPORTED_LANGS.has(locale) ? locale : "nl");
      u.searchParams.set("border", "false");
      u.searchParams.set("footer", "false");
      u.searchParams.set("width", "100");
      u.searchParams.set("background", "light");
    }
    return u.toString();
  } catch {
    return baseSrc;
  }
}

/**
 * Travelpayouts / Localrent canlı araç arama widget'ı.
 * - `overflow-visible` ile şehir açılır listesi ve takvim asla kesilmez.
 * - `border=false` & `lang={locale}` ile kalın koyu çerçeve kalkar, widget site dilinde (Felemenkçe/TR/EN) açılır.
 * - Üstteki ülke düğmeleriyle Türkiye, İspanya, Portekiz, Yunanistan, İtalya, Fas ve Dubai arasında tek tıkla geçilir.
 */
export function CarWidget({ src, locale = "nl" }: { src: string; locale?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const lang = pickLang(locale);
  const isLocalrent = useMemo(() => /promo_id=4322/.test(src), [src]);
  const [selectedId, setSelectedId] = useState<number>(109);

  const selected = useMemo(
    () => COUNTRIES.find((c) => c.id === selectedId) ?? COUNTRIES[0],
    [selectedId],
  );
  const activeSrc = useMemo(() => buildWidgetUrl(src, selected, lang), [src, selected, lang]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    el.innerHTML = "";
    const s = document.createElement("script");
    s.src = activeSrc;
    s.async = true;
    s.charset = "utf-8";
    el.appendChild(s);
    return () => {
      el.innerHTML = "";
    };
  }, [activeSrc]);

  return (
    <div className="relative z-20 flex w-full flex-col gap-3">
      {isLocalrent && (
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={COUNTRY_PROMPT[lang]}>
          <span className="mr-1 text-xs font-extrabold text-muted">{COUNTRY_PROMPT[lang]}</span>
          {COUNTRIES.map((c) => {
            const active = c.id === selected.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(c.id)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center rounded-pill border-2 border-solid px-3.5 py-1 text-[13px] font-extrabold transition-colors ${
                  active
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-line bg-white text-ink hover:border-primary hover:text-primary"
                }`}
              >
                {c.label[lang]}
              </button>
            );
          })}
        </div>
      )}

      {/* ÖNEMLİ: overflow-visible zorunludur; Localrent açılır şehir listesi ve tarih takvimi kutu dışına taşar. */}
      <div
        ref={hostRef}
        data-testid="car-widget"
        className="min-h-[148px] w-full overflow-visible rounded-[24px] border-2 border-solid border-line bg-white p-3 shadow-search sm:p-4"
      />
    </div>
  );
}
