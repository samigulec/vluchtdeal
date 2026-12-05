"use client";

import { useEffect, useRef } from "react";

/**
 * İsteğe bağlı Travelpayouts / Localrent araç arama widget gömücüsü.
 * TP_CAR_WIDGET_SRC (ör. https://tpembd.com/content?...) tanımlıysa kutunun içine güvenle betiği yükler.
 */
export function CarWidget({ src }: { src: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    el.innerHTML = "";
    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.charset = "utf-8";
    el.appendChild(s);
    return () => {
      el.innerHTML = "";
    };
  }, [src]);

  return (
    <div
      ref={hostRef}
      data-testid="car-widget"
      className="min-h-[140px] w-full overflow-hidden rounded-[24px] bg-white p-3 shadow-search"
    />
  );
}
