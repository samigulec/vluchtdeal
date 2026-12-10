import { ImageResponse } from "next/og";
import { loadFontFile } from "@/lib/font-file";

export const OG_CARD_SIZE = { width: 1200, height: 630 } as const;

export type SpotlightCardProps = {
  badgeText: string;
  originChip: string;
  seenText?: string;
  fromCity: string;
  toCity: string;
  fromLabel?: string;
  toLabel?: string;
  fromCode?: string;
  toCode?: string;
  directBadge?: string;
  airlineCode?: string;
  priceText: string;
  pricePrefix?: string;
  priceSubtext: string;
  normalPriceText?: string;
  saveBadgeText?: string;
  nightsText?: string;
  infoLeftLabel?: string;
  infoLeftValue?: string;
  infoRightLabel?: string;
  infoRightValue?: string;
  footerText: string;
  domainText: string;
};

export async function loadOgFonts() {
  const [fontBold, fontExtra] = await Promise.all([
    loadFontFile("Nunito_700Bold.ttf"),
    loadFontFile("Nunito_800ExtraBold.ttf"),
  ]);
  return [
    ...(fontBold ? [{ name: "Nunito", data: fontBold, weight: 700 as const, style: "normal" as const }] : []),
    ...(fontExtra ? [{ name: "Nunito", data: fontExtra, weight: 800 as const, style: "normal" as const }] : []),
  ];
}

function PirpirMascotSvg({ width = 54, height = 38 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 52 L 95 18 L 118 22 L 108 54 Z" fill="#9CC3FF" stroke="#1E2A44" strokeWidth="5" strokeLinejoin="round" />
      <path d="M34 58 L 20 26 L 40 26 L 58 52 Z" fill="#FF8A65" stroke="#1E2A44" strokeWidth="5" strokeLinejoin="round" />
      <rect x="24" y="46" width="146" height="56" rx="28" fill="#FFFFFF" stroke="#1E2A44" strokeWidth="5" />
      <circle cx="52" cy="68" r="6" fill="#9CC3FF" />
      <circle cx="72" cy="68" r="6" fill="#9CC3FF" />
      <path d="M112 66 Q 118 60 124 66" fill="none" stroke="#1E2A44" strokeWidth="5" strokeLinecap="round" />
      <path d="M140 66 Q 146 60 152 66" fill="none" stroke="#1E2A44" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="110" cy="82" rx="7" ry="4.5" fill="#FFB4A2" />
      <ellipse cx="156" cy="82" rx="7" ry="4.5" fill="#FFB4A2" />
      <path d="M124 78 Q 132 94 140 78 Z" fill="#1E2A44" />
      <path d="M84 84 L 70 122 L 100 122 L 112 88 Z" fill="#5B8DEF" stroke="#1E2A44" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="176" cy="74" r="7" fill="#FFD166" stroke="#1E2A44" strokeWidth="5" />
      <ellipse cx="184" cy="56" rx="4" ry="13" fill="#FFD166" stroke="#1E2A44" strokeWidth="4" />
      <ellipse cx="184" cy="92" rx="4" ry="13" fill="#FFD166" stroke="#1E2A44" strokeWidth="4" />
    </svg>
  );
}

function PlaneIconSvg() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21 12L14 14.5L9.5 20H7.5L10 13.8L5 14.2L3.5 16.5H2L3 12L2 7.5H3.5L5 9.8L10 10.2L7.5 4H9.5L14 9.5L21 12Z"
        fill="#2563EB"
      />
    </svg>
  );
}

function CalendarIconSvg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="5" width="18" height="16" rx="3" stroke="#2563EB" strokeWidth="2.4" />
      <path d="M3 10H21" stroke="#2563EB" strokeWidth="2.4" />
      <path d="M8 3V7" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 3V7" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function TicketIconSvg() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 7C4 5.9 4.9 5 6 5H18C19.1 5 20 5.9 20 7V10C18.9 10 18 10.9 18 12C18 13.1 18.9 14 20 14V17C20 18.1 19.1 19 18 19H6C4.9 19 4 18.1 4 17V14C5.1 14 6 13.1 6 12C6 10.9 5.1 10 4 10V7Z"
        stroke="#2563EB"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M10 12H14" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Satori uyumlu (tüm div'lerde display: flex) biniş kartı (boarding pass) tarzı 1200×630 Telegram & OG kartı.
 * Sol taraf: beyaz biniş kartı gövdesi (Kalkış ── ✈ ── Varış + büyük tarih/uçuş bilgisi).
 * Sağ taraf: koyu lacivert kopçalı fiyat bölümü (dev beyaz fiyat + indirim rozeti + mercan CTA).
 */
const airlineLogoCache = new Map<string, string>();

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

/** Aviasales resmi kare havayolu logosunu (96×96 PNG) data URI olarak yükler; hata/zaman aşımında null döner. */
async function loadAirlineLogoDataUri(code?: string): Promise<string | null> {
  const clean = (code ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9]{2}$/.test(clean)) return null;
  const cached = airlineLogoCache.get(clean);
  if (cached) return cached;
  try {
    const res = await fetch(`https://pics.avs.io/al_square/96/96/${clean}.png`, {
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return null;
    const ct = res.headers.get("content-type") ?? "";
    if (!ct.includes("image/png")) return null;
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 200) return null;
    const uri = `data:image/png;base64,${arrayBufferToBase64(buf)}`;
    airlineLogoCache.set(clean, uri);
    return uri;
  } catch {
    return null;
  }
}

export async function renderSpotlightDealCard(props: SpotlightCardProps): Promise<ImageResponse> {
  const [fonts, airlineLogoSrc] = await Promise.all([
    loadOgFonts(),
    loadAirlineLogoDataUri(props.airlineCode),
  ]);

  const longestCity = Math.max(props.fromCity.length, props.toCity.length);
  const cityFontSize = longestCity > 15 ? 34 : longestCity > 11 ? 40 : longestCity > 8 ? 48 : 54;
  const priceFontSize = props.priceText.length > 7 ? 56 : props.priceText.length > 5 ? 74 : 108;

  const fromLabel = props.fromLabel ?? "VERTREK";
  const toLabel = props.toLabel ?? "BESTEMMING";
  const hasInfoRow = Boolean((props.infoLeftLabel && props.infoLeftValue) || (props.infoRightLabel && props.infoRightValue));

  const outerBg = "#E5EFFC";
  const leftWidth = 772;
  const rightWidth = 380;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          background: outerBg,
          fontFamily: "Nunito, sans-serif",
          color: "#0F172A",
        }}
      >
        {/* Ana biniş kartı konteyneri */}
        <div
          style={{
            width: "1152px",
            height: "582px",
            display: "flex",
            flexDirection: "row",
            borderRadius: "36px",
            overflow: "hidden",
            position: "relative",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.16)",
            border: "2px solid #CBD9EE",
          }}
        >
          {/* SOL TARAF: Beyaz biniş kartı */}
          <div
            style={{
              width: `${leftWidth}px`,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "#FFFFFF",
              padding: "36px 44px 34px 44px",
            }}
          >
            {/* Üst şerit: Marka + Fırsat rozeti */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <PirpirMascotSvg width={56} height={39} />
                <div style={{ display: "flex", alignItems: "baseline", fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em" }}>
                  <span style={{ color: "#0F172A" }}>vluchtdeal</span>
                  <span style={{ color: "#FF5A36" }}>.nl</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#FFF1EC",
                  color: "#D93814",
                  border: "2px solid #FFD2C6",
                  borderRadius: "999px",
                  padding: "8px 20px",
                  fontSize: 17,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {props.badgeText}
              </div>
            </div>

            {/* Orta ana rota bölümü: Kalkış ─── ✈ ─── Varış */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                paddingTop: "10px",
                paddingBottom: "10px",
                gap: "18px",
              }}
            >
              {/* Kalkış */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", maxWidth: "265px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#64748B", letterSpacing: "0.08em" }}>{fromLabel}</span>
                  {props.fromCode ? (
                    <span
                      style={{
                        background: "#EFF6FF",
                        color: "#1D4ED8",
                        fontSize: 16,
                        fontWeight: 800,
                        padding: "2px 10px",
                        borderRadius: "999px",
                      }}
                    >
                      {props.fromCode}
                    </span>
                  ) : null}
                </div>
                <div style={{ display: "flex", fontSize: cityFontSize, fontWeight: 800, color: "#0F172A", lineHeight: 1.08 }}>
                  {props.fromCity}
                </div>
              </div>

              {/* Orta uçuş çizgisi + uçak + direkt rozeti */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flex: 1, gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", width: "100%", gap: "8px" }}>
                  <div style={{ display: "flex", width: "10px", height: "10px", borderRadius: "9999px", background: "#2563EB" }} />
                  <div style={{ display: "flex", flex: 1, height: "0px", borderTop: "3px dashed #93C5FD" }} />
                  <PlaneIconSvg />
                  <div style={{ display: "flex", flex: 1, height: "0px", borderTop: "3px dashed #93C5FD" }} />
                  <div style={{ display: "flex", width: "10px", height: "10px", borderRadius: "9999px", background: "#FF5A36" }} />
                </div>
                {props.directBadge ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "#EFF6FF",
                      color: "#1D4ED8",
                      borderRadius: "999px",
                      padding: "5px 16px",
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    {props.directBadge}
                  </div>
                ) : null}
              </div>

              {/* Varış */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px", maxWidth: "265px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {props.toCode ? (
                    <span
                      style={{
                        background: "#FFF1EC",
                        color: "#D93814",
                        fontSize: 16,
                        fontWeight: 800,
                        padding: "2px 10px",
                        borderRadius: "999px",
                      }}
                    >
                      {props.toCode}
                    </span>
                  ) : null}
                  <span style={{ fontSize: 16, fontWeight: 800, color: "#64748B", letterSpacing: "0.08em" }}>{toLabel}</span>
                </div>
                <div style={{ display: "flex", fontSize: cityFontSize, fontWeight: 800, color: "#0F172A", lineHeight: 1.08, textAlign: "right" }}>
                  {props.toCity}
                </div>
              </div>
            </div>

            {/* Alt bilgi kutuları: Tarih ve Uçuş/Havayolu */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}>
              {hasInfoRow ? (
                <div style={{ display: "flex", flexDirection: "row", gap: "16px", width: "100%" }}>
                  {props.infoLeftLabel && props.infoLeftValue ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "14px",
                        flex: 1,
                        background: "#F4F8FF",
                        border: "2px solid #DCE8FA",
                        borderRadius: "22px",
                        padding: "16px 20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "44px",
                          height: "44px",
                          borderRadius: "14px",
                          background: "#FFFFFF",
                          border: "1.5px solid #DCE8FA",
                        }}
                      >
                        <CalendarIconSvg />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <div style={{ display: "flex", fontSize: 14, fontWeight: 800, color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          {props.infoLeftLabel}
                        </div>
                        <div style={{ display: "flex", fontSize: props.infoLeftValue.length > 16 ? 19 : 23, fontWeight: 800, color: "#0F172A" }}>
                          {props.infoLeftValue}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {props.infoRightLabel && props.infoRightValue ? (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "14px",
                        flex: 1,
                        background: "#F4F8FF",
                        border: "2px solid #DCE8FA",
                        borderRadius: "22px",
                        padding: "16px 20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "48px",
                          height: "48px",
                          borderRadius: "14px",
                          background: "#FFFFFF",
                          border: "1.5px solid #DCE8FA",
                          overflow: "hidden",
                        }}
                      >
                        {airlineLogoSrc ? (
                          <img src={airlineLogoSrc} width={36} height={36} alt="" style={{ width: "36px", height: "36px", objectFit: "contain" }} />
                        ) : (
                          <TicketIconSvg />
                        )}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        <div style={{ display: "flex", fontSize: 14, fontWeight: 800, color: "#64748B", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          {props.infoRightLabel}
                        </div>
                        <div style={{ display: "flex", fontSize: props.infoRightValue.length > 16 ? 19 : 23, fontWeight: 800, color: "#0F172A" }}>
                          {props.infoRightValue}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Alt açıklama satırı + görülme tarihi rozeti */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "2px", gap: "12px" }}>
                <div style={{ display: "flex", fontSize: 18, fontWeight: 700, color: "#475569" }}>
                  {props.footerText}
                </div>
                {props.seenText ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      background: "#ECFDF5",
                      color: "#047857",
                      borderRadius: "999px",
                      padding: "6px 16px",
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    {props.seenText}
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* SAĞ TARAF: Koyu lacivert biniş kartı fiyat koçanı */}
          <div
            style={{
              width: `${rightWidth}px`,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              background: "linear-gradient(165deg, #0E2247 0%, #163774 58%, #0C1B38 100%)",
              color: "#FFFFFF",
              padding: "40px 34px 36px 34px",
              borderLeft: "4px dashed rgba(255, 255, 255, 0.28)",
            }}
          >
            {/* Üst rozet: İndirim veya Retour etiketi */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "40px" }}>
              {props.saveBadgeText ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#22C55E",
                    color: "#052E16",
                    borderRadius: "999px",
                    padding: "8px 22px",
                    fontSize: 21,
                    fontWeight: 800,
                  }}
                >
                  {props.saveBadgeText}
                </div>
              ) : (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "rgba(255, 255, 255, 0.14)",
                    color: "#DBEAFE",
                    borderRadius: "999px",
                    padding: "8px 22px",
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {props.originChip}
                </div>
              )}
            </div>

            {/* Orta dev fiyat */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              {props.pricePrefix ? (
                <div style={{ display: "flex", fontSize: 21, fontWeight: 800, color: "#93C5FD", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  {props.pricePrefix}
                </div>
              ) : null}

              <div
                style={{
                  display: "flex",
                  fontSize: priceFontSize,
                  fontWeight: 800,
                  lineHeight: 0.96,
                  color: "#FFFFFF",
                  letterSpacing: "-0.03em",
                }}
              >
                {props.priceText}
              </div>

              <div style={{ display: "flex", fontSize: 25, fontWeight: 800, color: "#DBEAFE", marginTop: "4px" }}>
                {props.priceSubtext}
              </div>

              {props.normalPriceText ? (
                <div style={{ display: "flex", fontSize: 21, fontWeight: 700, color: "#93C5FD", textDecoration: "line-through", marginTop: "2px" }}>
                  {props.normalPriceText}
                </div>
              ) : props.nightsText ? (
                <div
                  style={{
                    display: "flex",
                    background: "rgba(255, 255, 255, 0.12)",
                    color: "#E0F2FE",
                    borderRadius: "999px",
                    padding: "6px 18px",
                    fontSize: 19,
                    fontWeight: 800,
                    marginTop: "6px",
                  }}
                >
                  {props.nightsText}
                </div>
              ) : null}
            </div>

            {/* Alt parlak mercan CTA düğmesi */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                background: "#FF5A36",
                color: "#FFFFFF",
                borderRadius: "20px",
                padding: "16px 24px",
                fontSize: 24,
                fontWeight: 800,
                boxShadow: "0 12px 26px rgba(255, 90, 54, 0.42)",
              }}
            >
              {`${props.domainText}  →`}
            </div>
          </div>

          {/* Üst ve alt biniş kartı kopça çentikleri */}
          <div
            style={{
              position: "absolute",
              top: "-20px",
              left: `${leftWidth - 20}px`,
              width: "40px",
              height: "40px",
              borderRadius: "9999px",
              background: outerBg,
              border: "2px solid #CBD9EE",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              left: `${leftWidth - 20}px`,
              width: "40px",
              height: "40px",
              borderRadius: "9999px",
              background: outerBg,
              border: "2px solid #CBD9EE",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    { ...OG_CARD_SIZE, fonts },
  );
}

/** Fallback marka kartı (bulunamayan fırsat/rota için). */
export async function renderFallbackBrandCard(): Promise<ImageResponse> {
  const fonts = await loadOgFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          background: "linear-gradient(145deg, #0B1933 0%, #133066 52%, #0F172A 100%)",
          fontFamily: "Nunito, sans-serif",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "110px",
            height: "84px",
            borderRadius: "24px",
            background: "rgba(255, 255, 255, 0.12)",
            border: "2px solid rgba(255, 255, 255, 0.24)",
          }}
        >
          <PirpirMascotSvg width={68} height={48} />
        </div>
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 68, fontWeight: 800, letterSpacing: "-0.02em" }}>
          <span style={{ color: "#FFFFFF" }}>vluchtdeal</span>
          <span style={{ color: "#FF785A" }}>.nl</span>
        </div>
      </div>
    ),
    { ...OG_CARD_SIZE, fonts },
  );
}

/** Günlük Telegram kartı URL parametrelerini CRON_SECRET ile imzalar (sahte görsel üretimini önler). */
export async function signTelegramCardQuery(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sigBuf = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  const bytes = new Uint8Array(sigBuf);
  let hex = "";
  for (let i = 0; i < 16; i++) hex += bytes[i].toString(16).padStart(2, "0");
  return hex;
}
