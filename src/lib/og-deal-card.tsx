import { ImageResponse } from "next/og";
import { loadFontFile } from "@/lib/font-file";

export const OG_CARD_SIZE = { width: 1200, height: 630 } as const;

export type SpotlightCardProps = {
  badgeText: string;
  originChip: string;
  seenText?: string;
  fromCity: string;
  toCity: string;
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

function PirpirMascotSvg() {
  return (
    <svg width="58" height="41" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg">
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

/** Satori uyumlu (her div'de display: flex) koyu lacivert Spotlight fırsat/rota OG kartı (1200×630). */
export async function renderSpotlightDealCard(props: SpotlightCardProps): Promise<ImageResponse> {
  const fonts = await loadOgFonts();

  const longestCity = Math.max(props.fromCity.length, props.toCity.length);
  const routeFontSize = longestCity > 15 ? 44 : longestCity > 11 ? 52 : 58;
  const priceFontSize = props.priceText.length > 7 ? 56 : props.priceText.length > 5 ? 72 : 90;
  const hasInfoRow = Boolean((props.infoLeftLabel && props.infoLeftValue) || (props.infoRightLabel && props.infoRightValue));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "34px 44px 30px 44px",
          background: "linear-gradient(145deg, #0B1933 0%, #133066 52%, #0F172A 100%)",
          fontFamily: "Nunito, sans-serif",
          color: "#FFFFFF",
          position: "relative",
        }}
      >
        {/* Yumuşak dekoratif ışık daireleri */}
        <div
          style={{
            position: "absolute",
            top: "-110px",
            right: "-90px",
            width: "420px",
            height: "420px",
            borderRadius: "9999px",
            background: "rgba(59, 130, 246, 0.20)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-120px",
            left: "-80px",
            width: "360px",
            height: "360px",
            borderRadius: "9999px",
            background: "rgba(255, 90, 54, 0.16)",
            display: "flex",
          }}
        />

        {/* Üst marka çubuğu */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "76px",
                height: "58px",
                borderRadius: "18px",
                background: "rgba(255, 255, 255, 0.12)",
                border: "2px solid rgba(255, 255, 255, 0.24)",
              }}
            >
              <PirpirMascotSvg />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", fontSize: 38, fontWeight: 800, letterSpacing: "-0.02em" }}>
              <span style={{ color: "#FFFFFF" }}>vluchtdeal</span>
              <span style={{ color: "#FF785A" }}>.nl</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#FF5A36",
              color: "#FFFFFF",
              borderRadius: "999px",
              padding: "10px 26px",
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {props.badgeText}
          </div>
        </div>

        {/* Orta beyaz fırsat kartı */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "stretch",
            justifyContent: "space-between",
            gap: "30px",
            background: "#FFFFFF",
            color: "#0F172A",
            borderRadius: "34px",
            padding: "34px 38px",
            width: "100%",
            boxShadow: "0 26px 60px rgba(0, 0, 0, 0.35)",
          }}
        >
          {/* Sol: rota ve tarih/uçuş bilgisi */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
              gap: "20px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#EFF6FF",
                  color: "#1D4ED8",
                  borderRadius: "999px",
                  padding: "8px 20px",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {props.originChip}
              </div>
              {props.seenText ? (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#ECFDF5",
                    color: "#047857",
                    borderRadius: "999px",
                    padding: "8px 18px",
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  {props.seenText}
                </div>
              ) : null}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", fontSize: routeFontSize, fontWeight: 800, lineHeight: 1.06, color: "#0F172A" }}>
                <span>{props.fromCity}</span>
                <span style={{ color: "#2563EB", marginLeft: "14px" }}>→</span>
              </div>
              <div style={{ display: "flex", fontSize: routeFontSize, fontWeight: 800, lineHeight: 1.06, color: "#0F172A" }}>
                {props.toCity}
              </div>
            </div>

            {hasInfoRow ? (
              <div style={{ display: "flex", flexDirection: "row", gap: "14px", width: "100%" }}>
                {props.infoLeftLabel && props.infoLeftValue ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      background: "#F8FAFC",
                      border: "2px solid #E2E8F0",
                      borderRadius: "20px",
                      padding: "14px 18px",
                      gap: "4px",
                    }}
                  >
                    <div style={{ display: "flex", fontSize: 15, fontWeight: 800, color: "#64748B", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                      {props.infoLeftLabel}
                    </div>
                    <div style={{ display: "flex", fontSize: 22, fontWeight: 800, color: "#0F172A" }}>
                      {props.infoLeftValue}
                    </div>
                  </div>
                ) : null}
                {props.infoRightLabel && props.infoRightValue ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      flex: 1,
                      background: "#F8FAFC",
                      border: "2px solid #E2E8F0",
                      borderRadius: "20px",
                      padding: "14px 18px",
                      gap: "4px",
                    }}
                  >
                    <div style={{ display: "flex", fontSize: 15, fontWeight: 800, color: "#64748B", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                      {props.infoRightLabel}
                    </div>
                    <div style={{ display: "flex", fontSize: 22, fontWeight: 800, color: "#0F172A" }}>
                      {props.infoRightValue}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Sağ: mercan fiyat kutusu */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "330px",
              background: "linear-gradient(145deg, #FFF3EF 0%, #FFE2DA 100%)",
              border: "3px solid #FFCEC2",
              borderRadius: "28px",
              padding: "26px 24px",
              gap: "10px",
            }}
          >
            {props.saveBadgeText ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#16A34A",
                  color: "#FFFFFF",
                  borderRadius: "999px",
                  padding: "6px 18px",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {props.saveBadgeText}
              </div>
            ) : null}

            {props.pricePrefix ? (
              <div style={{ display: "flex", fontSize: 20, fontWeight: 800, color: "#9A3412", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                {props.pricePrefix}
              </div>
            ) : null}

            <div
              style={{
                display: "flex",
                fontSize: priceFontSize,
                fontWeight: 800,
                lineHeight: 1,
                color: "#FF5A36",
                letterSpacing: "-0.03em",
              }}
            >
              {props.priceText}
            </div>

            <div style={{ display: "flex", fontSize: 24, fontWeight: 800, color: "#0F172A" }}>
              {props.priceSubtext}
            </div>

            {props.normalPriceText ? (
              <div style={{ display: "flex", fontSize: 20, fontWeight: 700, color: "#64748B", textDecoration: "line-through" }}>
                {props.normalPriceText}
              </div>
            ) : props.nightsText ? (
              <div style={{ display: "flex", fontSize: 20, fontWeight: 700, color: "#64748B" }}>
                {props.nightsText}
              </div>
            ) : null}
          </div>
        </div>

        {/* Alt çubuk */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            background: "rgba(255, 255, 255, 0.10)",
            border: "2px solid rgba(255, 255, 255, 0.20)",
            borderRadius: "22px",
            padding: "14px 26px",
          }}
        >
          <div style={{ display: "flex", fontSize: 21, fontWeight: 700, color: "#DBEAFE" }}>
            {props.footerText}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#FFFFFF",
              color: "#0F172A",
              borderRadius: "14px",
              padding: "8px 20px",
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            {props.domainText}
          </div>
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
          <PirpirMascotSvg />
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
