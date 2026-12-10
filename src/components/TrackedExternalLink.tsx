"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent, type TrackEventName, type TrackParams } from "@/lib/analytics";

/**
 * Sunucu bileşenlerinden (TripExtras, /auto-huren, Telegram kartı) GA4 dönüşüm olayı
 * göndermek için ince dış bağlantı sarmalayıcısı.
 */
export function TrackedExternalLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: TrackEventName;
  eventParams?: TrackParams;
  children: ReactNode;
}) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(eventName, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
