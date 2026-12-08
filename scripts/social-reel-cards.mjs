#!/usr/bin/env node
// 9:16 dikey TikTok / Instagram Reels fırsat kartı üreteci.
// Canlı vluchtdeal.nl API'sinden en ucuz gerçek gidiş-dönüş uçuşlarını çeker ve
// doğrudan paylaşılabilir iki adet 1080×1920 PNG + Felemenkçe açıklama/hashtag üretir.
//
// Kullanım:
//   npm run deals:reels
//   OUT_DIR=/tmp/reels npm run deals:reels

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BASE = (process.env.LIVE_URL || "https://www.vluchtdeal.nl").replace(/\/$/, "");
const OUT_DIR = path.resolve(process.env.OUT_DIR || path.join(ROOT, "social-output"));

const HUBS = [
  { code: "AMS", label: "Amsterdam" },
  { code: "EIN", label: "Eindhoven" },
  { code: "RTM", label: "Rotterdam" },
  { code: "DUS", label: "Düsseldorf" },
];

const CITY_NL = {
  ist: "Istanbul",
  ayt: "Antalya",
  adb: "Izmir",
  esb: "Ankara",
  bjv: "Bodrum",
  dlm: "Dalaman",
  asr: "Kayseri",
  gzt: "Gaziantep",
  tzx: "Trabzon",
  bcn: "Barcelona",
  fco: "Rome",
  lhr: "Londen",
  cdg: "Parijs",
  lis: "Lissabon",
  dxb: "Dubai",
  nyc: "New York",
  agp: "Málaga",
  alc: "Alicante",
  pmi: "Palma de Mallorca",
  fao: "Faro",
  ath: "Athene",
  rak: "Marrakech",
  ndr: "Nador",
  cur: "Curaçao",
  vie: "Wenen",
  mil: "Milaan",
  mad: "Madrid",
  ber: "Berlijn",
  prg: "Praag",
  bud: "Boedapest",
  waw: "Warschau",
  dub: "Dublin",
  tfs: "Tenerife",
  lpa: "Gran Canaria",
  ibz: "Ibiza",
};

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtDateNl(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(d);
}

function fmtDateRangeNl(departIso, returnIso) {
  const d1 = new Date(`${departIso}T00:00:00Z`);
  const d2 = new Date(`${returnIso}T00:00:00Z`);
  if (d1.getUTCMonth() === d2.getUTCMonth() && d1.getUTCFullYear() === d2.getUTCFullYear()) {
    return `${d1.getUTCDate()} – ${fmtDateNl(returnIso)}`;
  }
  return `${fmtDateNl(departIso)} – ${fmtDateNl(returnIso)}`;
}

function daysBetween(departIso, returnIso) {
  const ms = new Date(`${returnIso}T00:00:00Z`).getTime() - new Date(`${departIso}T00:00:00Z`).getTime();
  return Math.max(1, Math.round(ms / 86_400_000));
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

const DEST_SEARCH_CODES = {
  ist: "city:IST",
  ayt: "AYT",
  adb: "ADB",
  esb: "ESB",
  bjv: "BJV",
  dlm: "DLM",
  asr: "ASR",
  gzt: "GZT",
  tzx: "TZX",
  fco: "city:ROM",
  bcn: "BCN",
  lhr: "city:LON",
  cdg: "city:PAR",
  lis: "LIS",
  dxb: "DXB",
  nyc: "city:NYC",
  agp: "AGP",
  alc: "ALC",
  pmi: "PMI",
  fao: "FAO",
  ath: "ATH",
  rak: "RAK",
  ndr: "NDR",
  cur: "CUR",
};

async function fetchEurPerTry() {
  try {
    const res = await fetch("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", {
      signal: AbortSignal.timeout(8_000),
    });
    const xml = await res.text();
    const m = xml.match(/currency=["']TRY["']\s+rate=["']([0-9.]+)["']/);
    if (m && Number(m[1]) > 1) return 1 / Number(m[1]);
  } catch {}
  return 1 / 50.5;
}

async function fetchDirectCandidates() {
  const eurPerTry = await fetchEurPerTry();
  const candidates = [];
  const maxDateIso = new Date(Date.now() + 180 * 86_400_000).toISOString().slice(0, 10);

  for (const hub of HUBS) {
    const res = await fetch(`${BASE}/api/deals?from=${encodeURIComponent(hub.code)}`, {
      signal: AbortSignal.timeout(15_000),
    }).catch(() => null);
    if (!res || !res.ok) continue;
    const data = await res.json();
    for (const [id, deal] of Object.entries(data.deals || {})) {
      // Yalnızca DİREKT (stops === 0) ve gerçek havayollu uçuşları al (17 saatlik aktarmalı uçuşlar asla Reels kartına girmez)
      if (!deal || !deal.price || !deal.date || !deal.returnDate) continue;
      if ((deal.stops ?? 0) !== 0) continue;
      if (deal.date > maxDateIso) continue;
      const destLabel =
        CITY_NL[id] ||
        (data.routeLinks?.[id]?.nereye
          ? data.routeLinks[id].nereye.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
          : null);
      if (!destLabel) continue;

      const priceEur = Math.round(deal.price * eurPerTry);
      if (priceEur < 25 || priceEur > 220) continue;

      const airlines = Array.isArray(deal.airlines) ? deal.airlines.filter((a) => a && a.toUpperCase() !== "MW") : [];
      if (!airlines.length) continue;

      const routeLink = data.routeLinks?.[id];
      const url = routeLink
        ? `${BASE}/vluchten/${routeLink.nereden}/${routeLink.nereye}`
        : `${BASE}/`;

      candidates.push({
        hub: hub.code,
        hubLabel: hub.label,
        id,
        searchCode: DEST_SEARCH_CODES[id] || id.toUpperCase(),
        destCode: id.toUpperCase(),
        destLabel,
        priceEur,
        date: deal.date,
        returnDate: deal.returnDate,
        nights: daysBetween(deal.date, deal.returnDate),
        seenDate: deal.seenDate || "",
        stops: 0,
        airlines: airlines.slice(0, 2).join(" / "),
        url,
      });
    }
  }

  // Her varış şehri için en ucuz direkt bileti seç, canlı doğrulama için ilk 6 adayı döndür
  const bestByDest = new Map();
  for (const c of candidates) {
    const prev = bestByDest.get(c.id);
    if (!prev || c.priceEur < prev.priceEur) bestByDest.set(c.id, c);
  }

  return [...bestByDest.values()].sort((a, b) => a.priceEur - b.priceEur).slice(0, 6);
}

/** Canlı vluchtdeal.nl/zoeken (White Label) sayfasından gerçek direkt EUR fiyatını okur. */
async function verifyLiveDirectDeal(browser, cand) {
  const ctx = await browser.newContext({
    locale: "nl-NL",
    viewport: { width: 1366, height: 900 },
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  });
  await ctx.route(
    /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net/,
    (route) => route.abort(),
  );
  const page = await ctx.newPage();
  try {
    const qs = new URLSearchParams({
      from: cand.hub,
      to: cand.searchCode,
      date: cand.date,
      return: cand.returnDate,
      adults: "1",
      direct: "1",
    });
    const url = `${BASE}/zoeken?${qs.toString()}`;
    await page.addInitScript(
      ({ to, date }) => {
        try {
          window.sessionStorage.setItem(
            "vd.initialSort",
            JSON.stringify({ to: to.replace(/^city:/i, "").toUpperCase(), date, mode: "cheap", at: Date.now() }),
          );
        } catch {}
      },
      { to: cand.searchCode, date: cand.date },
    );

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 25_000 });
    const start = Date.now();
    let cards = 0;
    while (Date.now() - start < 20_000) {
      cards = await page
        .evaluate(() => document.getElementById("tpwl-tickets")?.shadowRoot?.querySelectorAll('[data-role="flight-card"]').length ?? 0)
        .catch(() => 0);
      if (cards > 0) break;
      await page.waitForTimeout(500);
    }
    if (cards === 0) return null;
    await page.waitForTimeout(6000);

    const live = await page.evaluate((knownNames) => {
      const sr = document.getElementById("tpwl-tickets")?.shadowRoot;
      if (!sr) return null;
      const soft = sr.querySelector('[data-testid="soft-tickets-notice"], [class*="SoftTicketsNotice-module__root___"]');
      if (soft) return null;

      // Sol sütunda "Direct € XX" filtresi varsa gerçek direkt en ucuz fiyatı doğrudan oradan doğrula
      const text = sr.textContent || "";
      const directFilterMatch = text.match(/Direct\s*€\s*([\d\s.]+)/i);
      const directFilterNum = directFilterMatch ? Number(directFilterMatch[1].replace(/[^\d]/g, "")) : null;

      // Direkt kartların en ucuz fiyatını ve havayolu kodunu/adını oku
      const cardEls = [...sr.querySelectorAll('[data-role="flight-card"]')];
      let bestNum = Infinity;
      let bestAirlineCode = "";
      let bestAirlineName = "";
      for (const card of cardEls) {
        const el =
          card.querySelector('[data-testid^="flight-card-price"]') ??
          card.querySelector('[class*="FlightCard-module__cardLeftPrice___"]');
        const raw = (el?.textContent ?? "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/\u00a0/g, " ").trim();
        const num = Number(raw.replace(/[^\d]/g, ""));
        if (num > 0 && num < bestNum) {
          bestNum = num;
          bestAirlineCode = "";
          bestAirlineName = "";
          const imgs = [...card.querySelectorAll("img")];
          for (const img of imgs) {
            const src = img.getAttribute("src") || "";
            const m = src.match(/\/([A-Z0-9]{2})(?:@\dx)?\.png/i);
            if (m) {
              bestAirlineCode = m[1].toUpperCase();
              break;
            }
          }
          const cardLower = (card.textContent || "").toLowerCase();
          for (const name of knownNames) {
            if (cardLower.includes(name.toLowerCase())) {
              bestAirlineName = name;
              break;
            }
          }
        }
      }

      const finalNum = directFilterNum && directFilterNum >= 20 ? directFilterNum : bestNum;
      if (!Number.isFinite(finalNum) || finalNum < 20 || finalNum > 300) return null;
      return { priceEur: finalNum, airlineCode: bestAirlineCode, airlineName: bestAirlineName };
    }, Object.values(CODE_TO_AIRLINE));

    if (!live) return null;
    const liveAirline = live.airlineName || (live.airlineCode && CODE_TO_AIRLINE[live.airlineCode]) || cand.airlines;
    return {
      ...cand,
      priceEur: live.priceEur,
      airlines: liveAirline,
      seenDate: new Date().toISOString().slice(0, 10),
      liveVerified: true,
    };
  } catch {
    return null;
  } finally {
    await ctx.close();
  }
}

const FONT_LINKS = `
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet" />
`;

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    font-family: 'Nunito', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #0F172A;
    -webkit-font-smoothing: antialiased;
  }
  .display { font-family: 'Fredoka', 'Nunito', sans-serif; }
`;

const CODE_TO_AIRLINE = {
  FR: "Ryanair",
  HV: "Transavia",
  KL: "KLM",
  TK: "Turkish Airlines",
  PC: "Pegasus",
  XQ: "SunExpress",
  XC: "Corendon Airlines",
  CD: "Corendon Dutch Airlines",
  U2: "easyJet",
  VY: "Vueling",
  W6: "Wizz Air",
  VF: "AJet",
  LH: "Lufthansa",
  EW: "Eurowings",
  AF: "Air France",
  IB: "Iberia",
  BA: "British Airways",
  TP: "TAP Air Portugal",
  OR: "TUI fly",
  SN: "Brussels Airlines",
  A3: "Aegean",
  AZ: "ITA Airways",
  AT: "Royal Air Maroc",
};

const AIRLINE_CODES = {
  ryanair: "FR",
  transavia: "HV",
  klm: "KL",
  "turkish airlines": "TK",
  pegasus: "PC",
  sunexpress: "XQ",
  corendon: "XC",
  "corendon airlines": "XC",
  "corendon dutch airlines": "CD",
  easyjet: "U2",
  vueling: "VY",
  "wizz air": "W6",
  ajet: "VF",
  lufthansa: "LH",
  eurowings: "EW",
  "air france": "AF",
  iberia: "IB",
  "british airways": "BA",
  "tap air portugal": "TP",
  "tui fly": "OR",
  "brussels airlines": "SN",
  aegean: "A3",
  "ita airways": "AZ",
  "royal air maroc": "AT",
};

function airlineLogoUrl(airlineName) {
  const key = String(airlineName || "").split(" / ")[0].trim().toLowerCase();
  if (!key) return "";
  if (AIRLINE_CODES[key]) return `https://pics.avs.io/al_square/96/96/${AIRLINE_CODES[key]}.png`;
  for (const [name, code] of Object.entries(AIRLINE_CODES)) {
    if (key.startsWith(name) || name.startsWith(key)) return `https://pics.avs.io/al_square/96/96/${code}.png`;
  }
  return "";
}

function buildTop3Html(deals, pirpirSvg) {
  const seenNote = deals.find((d) => d.seenDate)?.seenDate;
  const seenText = seenNote ? `Prijzen gespot op ${fmtDateNl(seenNote)} · kunnen snel wijzigen` : "Live prijzen uit onze vluchtscanner · kunnen snel wijzigen";

  const allNlHubs = deals.every((d) => ["AMS", "EIN", "RTM"].includes(d.hub));
  const originHeadline = allNlHubs ? "vanaf Nederland" : "vanaf NL & grensstreek";

  const cardsHtml = deals
    .map((d, idx) => {
      const stopsText = d.stops === 0 ? "Direct" : `${d.stops} overstap`;
      const leadAirline = d.airlines ? d.airlines.split(" / ")[0] : "";
      const logoUrl = airlineLogoUrl(leadAirline);
      const metaParts = [fmtDateRangeNl(d.date, d.returnDate), `${d.nights} dagen`, stopsText, leadAirline].filter(Boolean);
      const rankColors = ["#FF5A36", "#2563EB", "#0EA5E9"];
      const rankBg = rankColors[idx] || "#2563EB";
      const logoImg = logoUrl
        ? `<img src="${logoUrl}" alt="" style="width:34px;height:34px;border-radius:8px;object-fit:contain;background:#fff;border:1.5px solid #E2E8F0;padding:3px;vertical-align:middle;" />`
        : "";
      return `
        <div class="deal-card">
          <div class="deal-left">
            <div class="deal-top-row">
              <span class="rank-pill" style="background:${rankBg};">#${idx + 1}</span>
              <span class="iata-pill">Vanaf ${esc(d.hub)} · ${esc(stopsText)}</span>
              ${logoImg}
            </div>
            <div class="route-title display">${esc(d.hubLabel)} → ${esc(d.destLabel)}</div>
            <div class="meta-line">${esc(metaParts.join(" · "))}</div>
          </div>
          <div class="deal-price-box">
            <div class="price-tag display">€${d.priceEur}</div>
            <div class="price-sub">retour p.p.</div>
          </div>
        </div>
      `;
    })
    .join("");

  return `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8" />
  ${FONT_LINKS}
  <style>
    ${BASE_CSS}
    body {
      background:
        radial-gradient(circle at 86% 10%, rgba(56, 189, 248, 0.28) 0%, rgba(56, 189, 248, 0) 42%),
        radial-gradient(circle at 14% 88%, rgba(255, 90, 54, 0.16) 0%, rgba(255, 90, 54, 0) 45%),
        linear-gradient(180deg, #E8F3FF 0%, #F8FBFF 46%, #FFF7F2 100%);
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 255px 142px 395px 66px;
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .mascot {
      width: 78px;
      height: 62px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mascot svg { width: 100%; height: 100%; }
    .brand-name {
      font-size: 38px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #0F172A;
    }
    .brand-name span { color: #FF5A36; }
    .live-badge {
      background: #0F172A;
      color: #FFFFFF;
      font-size: 19px;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      padding: 11px 22px;
      border-radius: 999px;
    }
    .hero-title {
      font-size: 60px;
      line-height: 1.07;
      font-weight: 700;
      color: #0F172A;
      letter-spacing: -0.02em;
      margin-bottom: 14px;
    }
    .hero-title .accent { color: #2563EB; }
    .hero-sub {
      font-size: 27px;
      font-weight: 700;
      color: #475569;
      margin-bottom: 28px;
    }
    .cards {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .deal-card {
      background: #FFFFFF;
      border: 3px solid #E2E8F0;
      border-radius: 32px;
      padding: 26px 30px;
      box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
    }
    .deal-left {
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
      flex: 1;
    }
    .deal-top-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .rank-pill {
      color: #FFFFFF;
      font-size: 21px;
      font-weight: 900;
      padding: 5px 15px;
      border-radius: 999px;
    }
    .iata-pill {
      background: #EFF6FF;
      color: #1D4ED8;
      font-size: 21px;
      font-weight: 800;
      padding: 5px 15px;
      border-radius: 999px;
      letter-spacing: 0.03em;
    }
    .route-title {
      font-size: 38px;
      font-weight: 700;
      line-height: 1.12;
      color: #0F172A;
    }
    .meta-line {
      font-size: 23px;
      font-weight: 700;
      color: #64748B;
    }
    .deal-price-box {
      background: #FFF4F1;
      border: 2.5px solid #FFD6CC;
      border-radius: 24px;
      padding: 16px 22px;
      text-align: center;
      min-width: 168px;
      flex-shrink: 0;
    }
    .price-tag {
      font-size: 56px;
      font-weight: 700;
      line-height: 1;
      color: #FF5A36;
    }
    .price-sub {
      margin-top: 5px;
      font-size: 19px;
      font-weight: 800;
      color: #9A3412;
    }
    .footer-cta {
      margin-top: 24px;
      background: #0F172A;
      color: #FFFFFF;
      border-radius: 30px;
      padding: 24px 30px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      box-shadow: 0 18px 36px rgba(15, 23, 42, 0.22);
    }
    .cta-title {
      font-size: 29px;
      font-weight: 700;
      line-height: 1.2;
      margin-bottom: 4px;
    }
    .cta-sub {
      font-size: 22px;
      font-weight: 700;
      color: #93C5FD;
    }
    .cta-pill {
      background: #FF5A36;
      color: #FFFFFF;
      font-size: 24px;
      font-weight: 900;
      padding: 14px 24px;
      border-radius: 18px;
      white-space: nowrap;
    }
    .disclaimer {
      margin-top: 14px;
      text-align: center;
      font-size: 19px;
      font-weight: 700;
      color: #64748B;
    }
  </style>
</head>
<body>
  <div>
    <div class="brand-row">
      <div class="brand-left">
        <div class="mascot">${pirpirSvg}</div>
        <div class="brand-name display">vluchtdeal<span>.nl</span></div>
      </div>
      <div class="live-badge">Deze week gespot</div>
    </div>

    <h1 class="hero-title display">
      3 goedkoopste <span class="accent">vliegtickets</span> ${esc(originHeadline)}
    </h1>
    <p class="hero-sub">Echte retourprijzen · direct vergeleken zonder extra kosten</p>

    <div class="cards">
      ${cardsHtml}
    </div>
  </div>

  <div>
    <div class="footer-cta">
      <div>
        <div class="cta-title display">Gratis dagelijkse vluchtdeals</div>
        <div class="cta-sub">Telegram: @vluchtdealnl · vluchtdeal.nl</div>
      </div>
      <div class="cta-pill">Link in bio</div>
    </div>
    <div class="disclaimer">${esc(seenText)}</div>
  </div>
</body>
</html>`;
}

function buildSpotlightHtml(deal, pirpirSvg) {
  const stopsText = deal.stops === 0 ? "Directe vlucht" : `${deal.stops} overstap`;
  const airlineText = deal.airlines || "Meerdere maatschappijen";
  const seenText = deal.seenDate ? `Gezien op ${fmtDateNl(deal.seenDate)}` : "Vandaag gespot";

  return `<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8" />
  ${FONT_LINKS}
  <style>
    ${BASE_CSS}
    body {
      background:
        radial-gradient(circle at 80% 14%, rgba(96, 165, 250, 0.38) 0%, rgba(37, 99, 235, 0) 46%),
        radial-gradient(circle at 18% 82%, rgba(255, 90, 54, 0.28) 0%, rgba(255, 90, 54, 0) 44%),
        linear-gradient(170deg, #0B1933 0%, #102A5C 52%, #0F172A 100%);
      color: #FFFFFF;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 265px 142px 405px 66px;
    }
    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .mascot {
      width: 84px;
      height: 66px;
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.22);
      border-radius: 22px;
      padding: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .mascot svg { width: 100%; height: 100%; }
    .brand-name {
      font-size: 38px;
      font-weight: 700;
      color: #FFFFFF;
    }
    .brand-name span { color: #FF785A; }
    .spot-pill {
      background: #FF5A36;
      color: #FFFFFF;
      font-size: 20px;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 12px 24px;
      border-radius: 999px;
      box-shadow: 0 12px 30px rgba(255, 90, 54, 0.42);
    }
    .card {
      background: #FFFFFF;
      color: #0F172A;
      border-radius: 42px;
      padding: 44px 42px;
      box-shadow: 0 32px 70px rgba(0, 0, 0, 0.38);
      display: flex;
      flex-direction: column;
      gap: 28px;
    }
    .iata-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .iata-chip {
      background: #EFF6FF;
      color: #1D4ED8;
      font-size: 26px;
      font-weight: 900;
      padding: 10px 22px;
      border-radius: 999px;
      letter-spacing: 0.04em;
    }
    .seen-chip {
      background: #ECFDF5;
      color: #047857;
      font-size: 22px;
      font-weight: 800;
      padding: 10px 20px;
      border-radius: 999px;
    }
    .route-hero {
      font-size: 70px;
      line-height: 1.05;
      font-weight: 700;
      color: #0F172A;
      letter-spacing: -0.02em;
    }
    .route-hero .arrow {
      color: #2563EB;
      display: inline-block;
      margin: 0 10px;
    }
    .price-banner {
      background: linear-gradient(135deg, #FFF3EF 0%, #FFE4DC 100%);
      border: 3px solid #FFCEC2;
      border-radius: 32px;
      padding: 30px 34px;
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
    }
    .price-big {
      font-size: 114px;
      line-height: 0.95;
      font-weight: 700;
      color: #FF5A36;
    }
    .price-meta {
      text-align: right;
    }
    .price-label {
      font-size: 32px;
      font-weight: 900;
      color: #0F172A;
    }
    .price-note {
      font-size: 23px;
      font-weight: 700;
      color: #64748B;
      margin-top: 4px;
    }
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .detail-box {
      background: #F8FAFC;
      border: 2px solid #E2E8F0;
      border-radius: 24px;
      padding: 20px 22px;
    }
    .detail-label {
      font-size: 19px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748B;
      margin-bottom: 6px;
    }
    .detail-value {
      font-size: 27px;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.2;
    }
    .bottom-cta {
      background: rgba(255, 255, 255, 0.12);
      border: 2px solid rgba(255, 255, 255, 0.24);
      border-radius: 30px;
      padding: 26px 30px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
    }
    .cta-main {
      font-size: 30px;
      font-weight: 700;
      color: #FFFFFF;
      margin-bottom: 4px;
    }
    .cta-sub {
      font-size: 22px;
      font-weight: 700;
      color: #BFDBFE;
    }
    .cta-btn {
      background: #FFFFFF;
      color: #0F172A;
      font-size: 24px;
      font-weight: 900;
      padding: 15px 24px;
      border-radius: 18px;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <div class="top-bar">
    <div class="brand-left">
      <div class="mascot">${pirpirSvg}</div>
      <div class="brand-name display">vluchtdeal<span>.nl</span></div>
    </div>
    <div class="spot-pill">Vluchtdeal gespot</div>
  </div>

  <div class="card">
    <div class="iata-row">
      <div class="iata-chip">Vanaf ${esc(deal.hub)} · Retour</div>
      <div class="seen-chip">${esc(seenText)}</div>
    </div>

    <div class="route-hero display">
      ${esc(deal.hubLabel)}<span class="arrow">→</span><br />${esc(deal.destLabel)}
    </div>

    <div class="price-banner">
      <div class="price-big display">€${deal.priceEur}</div>
      <div class="price-meta">
        <div class="price-label">Retour p.p.</div>
        <div class="price-note">${deal.nights} dagen weg</div>
      </div>
    </div>

    <div class="details-grid">
      <div class="detail-box">
        <div class="detail-label">Reisdata</div>
        <div class="detail-value">${esc(fmtDateRangeNl(deal.date, deal.returnDate))}</div>
      </div>
      <div class="detail-box">
        <div class="detail-label">Vlucht</div>
        <div class="detail-value" style="display:flex;align-items:center;gap:14px;">
          ${airlineLogoUrl(airlineText) ? `<img src="${airlineLogoUrl(airlineText)}" alt="" style="width:48px;height:48px;border-radius:12px;object-fit:contain;background:#fff;border:1.5px solid #E2E8F0;padding:4px;flex-shrink:0;" />` : ""}
          <span>${esc(stopsText)} · ${esc(airlineText)}</span>
        </div>
      </div>
    </div>
  </div>

  <div class="bottom-cta">
    <div>
      <div class="cta-main display">Volg @vluchtdealnl voor elke deal</div>
      <div class="cta-sub">Gratis Telegram-kanaal · vluchtdeal.nl</div>
    </div>
    <div class="cta-btn">Link in bio</div>
  </div>
</body>
</html>`;
}

function buildCaptions(deals) {
  const lead = deals[0];
  const top3Lines = deals
    .map(
      (d, idx) =>
        `${idx + 1}. ${d.hubLabel} → ${d.destLabel}: €${d.priceEur} retour (${fmtDateRangeNl(d.date, d.returnDate)})`,
    )
    .join("\n");

  const captionTop3 = [
    "3 goedkoopste vliegtickets die we deze week vanaf Nederland spotten ✈️👇",
    "",
    top3Lines,
    "",
    "Alle prijzen zijn echte retourprijzen zonder extra boekingskosten. Prijzen kunnen snel veranderen — check de live prijs via de link in bio (vluchtdeal.nl) of krijg elke dag automatisch de scherpste deal in ons gratis Telegram-kanaal: t.me/vluchtdealnl 📲",
    "",
    "#vliegtickets #goedkoopvliegen #vluchtdeal #stedentrip #vakantietips #reizen #eindhovenairport #schiphol #rotterdamairport #citytrip",
  ].join("\n");

  const stopsLabel = lead.stops === 0 ? "direct" : `${lead.stops} overstap`;
  const captionSpotlight = [
    `✈️ Vluchtdeal gespot: ${lead.hubLabel} → ${lead.destLabel} voor €${lead.priceEur} retour!`,
    "",
    `📅 Data: ${fmtDateRangeNl(lead.date, lead.returnDate)} (${lead.nights} dagen)`,
    `🛫 Vlucht: ${stopsLabel}${lead.airlines ? ` met ${lead.airlines}` : ""}`,
    `🔗 Direct checken: ${lead.url}`,
    "",
    "Wil je zulke deals niet missen? Link in bio of word gratis lid van ons Telegram-kanaal @vluchtdealnl 🔔",
    "",
    `#vliegtickets #${lead.destLabel.toLowerCase().replace(/[^a-z0-9]/g, "")} #goedkoopvliegen #vluchtdeal #stedentrip #reistips #nederland`,
  ].join("\n");

  const pinterestTop3 = [
    `Pin Titel: 3 Goedkoopste Directe Vliegtickets vanaf Nederland (al vanaf €${lead.priceEur} retour!)`,
    `Pin Link: ${BASE}/deals`,
    `Pin Beschrijving: Goedkoop vliegen vanaf Eindhoven, Schiphol, Rotterdam of Düsseldorf? Bekijk deze 3 directe retourdeals: ${deals.map((d) => `${d.hubLabel}–${d.destLabel} €${d.priceEur}`).join(" · ")}. Gratis vergelijken zonder extra kosten op vluchtdeal.nl!`,
  ].join("\n");

  const pinterestSpotlight = [
    `Pin Titel: Goedkope Vliegtickets ${lead.hubLabel} – ${lead.destLabel} vanaf €${lead.priceEur} retour`,
    `Pin Link: ${lead.url}`,
    `Pin Beschrijving: Directe retourvlucht ${lead.hubLabel} naar ${lead.destLabel} gespot vanaf €${lead.priceEur} (${fmtDateRangeNl(lead.date, lead.returnDate)}). Vergelijk live vliegticketprijzen gratis op vluchtdeal.nl.`,
  ].join("\n");

  return { captionTop3, captionSpotlight, pinterestTop3, pinterestSpotlight };
}

async function main() {
  const candidates = await fetchDirectCandidates();
  if (candidates.length < 1) {
    console.error("Güncel direkt fırsat adayı bulunamadı.");
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pirpirSvg = fs.readFileSync(path.join(ROOT, "assets/characters/pirpir-mutlu.svg"), "utf8");

  const executablePath = findChromeExecutable();
  const skipLive = process.env.SKIP_LIVE_CHECK === "1";

  // Canlı White Label doğrulaması için gerçek Chrome penceresi (ekran dışında; headless White Label bot filtresini tetikleyebiliyor)
  const verifyBrowser = skipLive
    ? null
    : await chromium.launch({
        headless: false,
        args: ["--window-position=-2400,-2400"],
        ...(executablePath ? { executablePath } : {}),
      });

  let deals = [];
  try {
    if (verifyBrowser) {
      console.log(`🔍 ${candidates.length} direkt fırsat vluchtdeal.nl/zoeken üzerinde canlı doğrulanıyor...`);
      for (const cand of candidates) {
        const checked = await verifyLiveDirectDeal(verifyBrowser, cand);
        if (checked) {
          console.log(`   ✓ ${checked.hubLabel} → ${checked.destLabel} (${checked.date}..${checked.returnDate}): canlı €${checked.priceEur} direct`);
          deals.push(checked);
        } else {
          console.log(`   ✗ ${cand.hubLabel} → ${cand.destLabel}: canlı direkt fiyat doğrulanamadı, atlandı`);
        }
        if (deals.length >= 4) break;
      }
      deals = deals.sort((a, b) => a.priceEur - b.priceEur).slice(0, 3);
    } else {
      deals = candidates.slice(0, 3);
    }
  } finally {
    if (verifyBrowser) await verifyBrowser.close();
  }

  if (!deals.length) {
    console.error("Canlı doğrulamadan geçen direkt fırsat bulunamadı.");
    process.exit(1);
  }

  const spotlightIdx = Math.max(0, Math.min(deals.length - 1, Number(process.env.SPOTLIGHT_INDEX || 0)));
  const spotlightDeal = deals[spotlightIdx];

  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });

    // 1. Top 3 Reels / TikTok kartı
    await page.setContent(buildTop3Html(deals, pirpirSvg), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const top3Path = path.join(OUT_DIR, "reel-top3-deals.png");
    await page.screenshot({ path: top3Path, type: "png" });

    // 2. Tekli Spotlight Reels / TikTok kartı
    await page.setContent(buildSpotlightHtml(spotlightDeal, pirpirSvg), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const spotlightPath = path.join(OUT_DIR, "reel-spotlight-deal.png");
    await page.screenshot({ path: spotlightPath, type: "png" });

    const dealsJsonFile = path.join(OUT_DIR, "deals-verified.json");
    fs.writeFileSync(
      dealsJsonFile,
      JSON.stringify(
        {
          generatedDate: new Date().toISOString().slice(0, 10),
          spotlightIdx,
          deals,
        },
        null,
        2,
      ),
      "utf8",
    );

    const { captionTop3, captionSpotlight, pinterestTop3, pinterestSpotlight } = buildCaptions(deals);
    const captionsFile = path.join(OUT_DIR, "captions.txt");
    const captionsContent = [
      "=== 1) TOP 3 REEL / TIKTOK (reel-top3-deals.png) ===",
      captionTop3,
      "",
      "=== 2) SPOTLIGHT REEL / TIKTOK (reel-spotlight-deal.png) ===",
      captionSpotlight,
      "",
      "=== 3) PINTEREST PIN — TOP 3 (reel-top3-deals.png) ===",
      pinterestTop3,
      "",
      "=== 4) PINTEREST PIN — SPOTLIGHT (reel-spotlight-deal.png) ===",
      pinterestSpotlight,
      "",
    ].join("\n");
    fs.writeFileSync(captionsFile, captionsContent, "utf8");

    console.log(`\n✅ 2 adet 1080×1920 (9:16) dikey Reels/TikTok görseli üretildi:`);
    console.log(`   - ${top3Path}`);
    console.log(`   - ${spotlightPath}`);
    console.log(`   - ${captionsFile}\n`);
    console.log(captionsContent);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Hata:", err);
  process.exit(1);
});
