"use client";

import { useEffect, useState } from "react";
import { trackEvent, type TrackEventName } from "@/lib/analytics";

export type CrossSellItem = {
  kind: "car" | "esim" | "activities" | "hotel" | "compensation";
  href: string;
  title: string;
  desc: string;
  cta: string;
  eventName: TrackEventName;
  eventParams: Record<string, string | number | boolean | undefined>;
};

type Props = {
  heading: string;
  subtitle: string;
  closeLabel: string;
  partnerNote: string;
  items: CrossSellItem[];
};

const ICON_BG: Record<CrossSellItem["kind"], string> = {
  car: "bg-sky text-primary",
  hotel: "bg-sky text-primary",
  esim: "bg-green-soft text-green-text",
  activities: "bg-sun-soft text-ink",
  compensation: "bg-coral-soft text-ink",
};

function KindIcon({ kind }: { kind: CrossSellItem["kind"] }) {
  if (kind === "car") {
    return (
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
        <circle cx="7" cy="17" r="2" />
        <path d="M9 17h6" />
        <circle cx="17" cy="17" r="2" />
      </svg>
    );
  }
  if (kind === "esim") {
    return (
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    );
  }
  if (kind === "activities") {
    return (
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </svg>
    );
  }
  if (kind === "hotel") {
    return (
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4v16" />
        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
        <path d="M2 17h20" />
        <path d="M6 8v9" />
      </svg>
    );
  }
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

/**
 * Kullanıcı bir uçuş fırsatına (/git?...) tıkladığında yeni sekmede bilet açılırken,
 * arka planda kalan vluchtdeal.nl sekmesinde o şehre özel araç, eSIM ve tur kartlarını sunar.
 */
export function PostClickCrossSellClient({ heading, subtitle, closeLabel, partnerNote, items }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a[href*="/git?"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      // Uçuş bağlantısı yeni sekmede kesintisiz açılır; bizim sekmede çapraz satış penceresi hazır bekler.
      window.setTimeout(() => setOpen(true), 250);
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [items.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open || items.length === 0) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="post-click-cross-sell-title"
      data-testid="post-click-cross-sell"
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-[640px] flex-col gap-4 overflow-y-auto rounded-[30px] border-2 border-solid border-line bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h2 id="post-click-cross-sell-title" className="m-0 font-display text-[22px] font-bold leading-tight text-ink sm:text-[26px]">
              {heading}
            </h2>
            <p className="m-0 text-sm font-semibold text-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="inline-flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-pill border-2 border-solid border-line bg-field text-lg font-extrabold text-ink transition-colors hover:border-primary hover:text-primary"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <a
              key={item.kind}
              href={item.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              onClick={() => trackEvent(item.eventName, item.eventParams)}
              className="flex flex-col justify-between gap-2.5 rounded-[22px] border-2 border-solid border-line bg-field/60 p-4 text-ink no-underline transition-colors hover:border-primary hover:bg-white"
            >
              <div className="flex flex-col gap-1.5">
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-[12px] ${ICON_BG[item.kind]}`}>
                  <KindIcon kind={item.kind} />
                </span>
                <span className="font-display text-[17px] font-bold leading-snug text-ink">{item.title}</span>
                <span className="text-xs font-semibold leading-relaxed text-muted">{item.desc}</span>
              </div>
              <span className="font-display text-sm font-semibold text-primary">{item.cta}</span>
            </a>
          ))}
        </div>

        <p className="m-0 text-xs font-semibold text-muted">{partnerNote}</p>
      </div>
    </div>
  );
}
