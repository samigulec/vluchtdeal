import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { isAffiliate, outboundPartner } from "@/config/affiliate";

const STEPS = [
  { key: "search", n: 1, bg: "bg-sun text-ink" },
  { key: "pick", n: 2, bg: "bg-green-soft text-green-text" },
  { key: "fly", n: 3, bg: "bg-sky text-primary" },
] as const;

export async function Steps() {
  const t = await getTranslations("home.steps");
  // Ortaklık modunda son adım: bileti seçilen satıcıdan almak
  const key = (k: (typeof STEPS)[number]["key"]) => (k === "fly" && isAffiliate() ? "flyAff" : k);
  return (
    <section className="mx-auto max-w-page px-4 pt-14 md:px-6 md:pt-[88px]">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
        {STEPS.map((s) => (
          <div
            key={s.key}
            className="flex flex-col items-center gap-3 rounded-[28px] border-2 border-solid border-line bg-white px-6 py-7 text-center"
          >
            <span className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-2xl font-bold ${s.bg}`}>
              {s.n}
            </span>
            <h3 className="m-0 font-display text-2xl font-semibold text-ink">{t(`${key(s.key)}.title`)}</h3>
            <p className="m-0 text-sm font-semibold leading-relaxed text-muted md:text-[15px]">
              {t(`${key(s.key)}.text`, { partner: outboundPartner(), brand: brand.name })}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
