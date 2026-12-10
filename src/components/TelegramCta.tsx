// Site genelinde (ana sayfa, /deals, rota sayfaları) ücretsiz Telegram fırsat kanalı katılım kartı.
import { Pirpir } from "./characters";
import { TrackedExternalLink } from "./TrackedExternalLink";
import { pick, type L } from "@/data/mock/routes";

const DEFAULT_CHANNEL_URL = "https://t.me/vluchtdealnl";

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
  badge: l("Gratis Telegram-kanaal", "Ücretsiz Telegram kanalı", "Free Telegram channel", "Kostenloser Telegram-Kanal"),
  title: l(
    "Ontvang dagelijks de goedkoopste vluchtdeals",
    "Her gün en ucuz uçak biletleri cebine gelsin",
    "Get the cheapest Dutch flight deals daily",
    "Jeden Tag die günstigsten Flugdeals direkt aufs Handy",
  ),
  text: l(
    "Elke avond één echte retourdeal vanaf Amsterdam, Eindhoven, Rotterdam of Düsseldorf — direct vergeleken, zonder spam.",
    "Her akşam Amsterdam, Eindhoven, Rotterdam veya Düsseldorf çıkışlı en ucuz gerçek uçuş fırsatı — spam yok, ücretsiz.",
    "One hand-picked real return deal from Amsterdam, Eindhoven, Rotterdam or Düsseldorf every evening — free, no spam.",
    "Jeden Abend ein echter Hin- und Rückflug-Deal ab Amsterdam, Eindhoven, Rotterdam oder Düsseldorf — kostenlos, ohne Spam.",
  ),
  cta: l("Volg @vluchtdealnl op Telegram →", "@vluchtdealnl kanalına katıl →", "Join @vluchtdealnl on Telegram →", "@vluchtdealnl auf Telegram folgen →"),
};

export function telegramChannelUrl(): string {
  const raw = process.env.NEXT_PUBLIC_TELEGRAM_CHANNEL_URL?.trim();
  return raw && /^https:\/\/t\.me\//i.test(raw) ? raw : DEFAULT_CHANNEL_URL;
}

export function TelegramCta({
  locale,
  placement,
  compact = false,
}: {
  locale: string;
  placement: "home" | "deals" | "route";
  compact?: boolean;
}) {
  const href = telegramChannelUrl();

  const card = (
    <div
      data-testid="telegram-cta"
      className={`flex flex-col items-start justify-between gap-6 rounded-[36px] bg-sky md:flex-row md:items-center ${
        compact ? "px-6 py-6 md:px-8 md:py-7" : "px-6 py-8 md:px-10 md:py-10"
      }`}
    >
      <div className="flex items-start gap-4 md:items-center md:gap-6">
        <div className="hidden shrink-0 sm:block">
          <Pirpir happy width={compact ? 88 : 112} height={compact ? 62 : 78} aria-hidden />
        </div>
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-pill bg-white px-3.5 py-1 text-xs font-extrabold text-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21.9 4.6a1 1 0 0 0-1.1-.2L2.8 11.6a1 1 0 0 0 .1 1.9l4.7 1.5 1.8 5.4a1 1 0 0 0 1.6.4l2.7-2.4 4.6 3.4a1 1 0 0 0 1.6-.6l2.8-15.4a1 1 0 0 0-.8-1.2zM9.2 14.3l8.6-5.7-6.9 7.2-.6 2.8-1.1-4.3z" />
            </svg>
            {pick(COPY.badge, locale)}
          </span>
          <h2 className={`m-0 font-display font-bold leading-tight text-ink ${compact ? "text-[22px] md:text-[26px]" : "text-[26px] md:text-[32px]"}`}>
            {pick(COPY.title, locale)}
          </h2>
          <p className="m-0 max-w-[580px] text-[15px] font-semibold leading-relaxed text-muted">
            {pick(COPY.text, locale)}
          </p>
        </div>
      </div>

      <TrackedExternalLink
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        eventName="telegram_join_click"
        eventParams={{ placement, locale }}
        className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-pill bg-primary px-6 py-3 font-display text-[16px] font-semibold text-white no-underline shadow-search transition-colors hover:bg-primary-dark"
      >
        {pick(COPY.cta, locale)}
      </TrackedExternalLink>
    </div>
  );

  if (placement === "home") {
    return <section className="mx-auto mt-14 max-w-page px-4 md:mt-20 md:px-6">{card}</section>;
  }
  return <section>{card}</section>;
}
