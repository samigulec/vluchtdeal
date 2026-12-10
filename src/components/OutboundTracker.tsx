"use client";

import { useEffect } from "react";
import { trackOutboundConversion } from "@/lib/analytics";

/**
 * Satıcıya gidişleri tek yerden yakalar (Google Ads dönüşümü + GA4 olayı):
 * - sitedeki "Fırsata git" bağlantıları (`/git?…`);
 * - canlı widget'ta satıcı bağlantıları (`…/wl/redirect?…`, widget'ın açık gölge DOM'unda; `composedPath` ile görünür).
 * Yakalama aşamasında dinler, yönlendirmeyi değiştirmez ya da geciktirmez.
 */
export function OutboundTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      for (const node of e.composedPath()) {
        if (!(node instanceof HTMLAnchorElement)) continue;
        const href = node.getAttribute("href") ?? "";
        if (/\/git\?/.test(href)) return trackOutboundConversion({ source: "deal_link" });
        if (/\/wl\/redirect\?/.test(href)) return trackOutboundConversion({ source: "live_widget" });
        return;
      }
    };
    // Orta tuşla yeni sekmede açma da sayılır
    const onAux = (e: MouseEvent) => e.button === 1 && onClick(e);
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", onAux, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("auxclick", onAux, true);
    };
  }, []);
  return null;
}
