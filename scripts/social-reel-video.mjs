#!/usr/bin/env node
// 6.5 saniyelik 1080×1920 (9:16) 30fps H.264 MP4 TikTok / Instagram Reels video üreteci.
// Canlı doğrulanmış fırsatları (social-output/deals-verified.json — yoksa önce deals:reels çalıştırır)
// Chrome'un yerleşik H.264 MediaRecorder motoruyla ekstra FFmpeg gerektirmeden MP4 olarak kaydeder.
//
// Kullanım:
//   npm run deals:video
//   OUT_DIR=/tmp/reels npm run deals:video

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.resolve(process.env.OUT_DIR || path.join(ROOT, "social-output"));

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

function fmtDateNl(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", timeZone: "UTC" }).format(d);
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

function keywordFromCity(city) {
  return String(city || "DEAL")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z]/g, "")
    .toUpperCase() || "DEAL";
}

const AIRLINE_IATA = {
  ryanair: "FR",
  eurowings: "EW",
  ajet: "VF",
  anadolujet: "VF",
  pegasus: "PC",
  transavia: "HV",
  corendon: "XC",
  klm: "KL",
  tui: "OR",
  easyjet: "U2",
  "turkish airlines": "TK",
  sunexpress: "XQ",
  vueling: "VY",
  "wizz air": "W6",
  lufthansa: "LH",
  "tap air portugal": "TP",
  iberia: "IB",
  "british airways": "BA",
  "air france": "AF",
  ita: "AZ",
  aegean: "A3",
};

async function fetchAirlineLogoDataUri(airlineName) {
  const lower = String(airlineName || "").trim().toLowerCase();
  const hit = Object.entries(AIRLINE_IATA).find(([k]) => lower.includes(k));
  if (!hit) return null;
  try {
    const res = await fetch(`https://pics.avs.io/al_square/96/96/${hit[1]}.png`, {
      signal: AbortSignal.timeout(4_000),
    });
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

function ensureVerifiedDeals() {
  const today = new Date().toISOString().slice(0, 10);
  const file = path.join(OUT_DIR, "deals-verified.json");
  if (fs.existsSync(file)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      if (parsed.generatedDate === today && Array.isArray(parsed.deals) && parsed.deals.length > 0) {
        return parsed;
      }
    } catch {}
  }
  console.log("🔄 Bugünün canlı doğrulanmış fırsatları çekiliyor (deals:reels)...");
  execFileSync(process.execPath, [path.join(__dirname, "social-reel-cards.mjs")], {
    stdio: "inherit",
    env: { ...process.env, OUT_DIR },
  });
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function buildRecorderHtml() {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito:wght@700;800;900&display=swap" rel="stylesheet" />
  <style>
    html, body { margin: 0; padding: 0; background: #000; overflow: hidden; }
    canvas { display: block; width: 1080px; height: 1920px; }
  </style>
</head>
<body>
  <canvas id="c" width="1080" height="1920"></canvas>
  <script>
    const W = 1080, H = 1920;
    const c = document.getElementById("c");
    const ctx = c.getContext("2d");

    const easeOutCubic = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3);
    const easeOutBack = (x) => {
      const t = Math.max(0, Math.min(1, x));
      const c1 = 1.45, c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };
    const prog = (t, start, dur) => Math.max(0, Math.min(1, (t - start) / dur));

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.closePath();
    }

    function loadImg(src) {
      if (!src) return Promise.resolve(null);
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    function drawBrandHeader(pirpirImg, badgeText, darkMode, alpha, slideY) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(0, slideY);
      const left = 68, top = 262;

      if (darkMode) {
        roundRect(left, top, 78, 78, 22);
        ctx.fillStyle = "rgba(255,255,255,0.12)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      if (pirpirImg) {
        ctx.drawImage(pirpirImg, left + (darkMode ? 8 : 0), top + (darkMode ? 12 : 6), darkMode ? 62 : 76, darkMode ? 54 : 64);
      }

      ctx.font = "700 44px 'Fredoka', sans-serif";
      ctx.textBaseline = "middle";
      const bx = left + 92, by = top + 40;
      ctx.fillStyle = darkMode ? "#ffffff" : "#152238";
      ctx.fillText("vlucht", bx, by);
      const w1 = ctx.measureText("vlucht").width;
      ctx.fillStyle = "#ff5a36";
      ctx.fillText("deal", bx + w1, by);
      const w2 = ctx.measureText("deal").width;
      ctx.font = "700 32px 'Fredoka', sans-serif";
      ctx.fillStyle = darkMode ? "rgba(255,255,255,0.75)" : "#2563eb";
      ctx.fillText(".nl", bx + w1 + w2 + 2, by + 4);

      // Sağ üst rozet (sağ TikTok güvenli alanından kaçın: max x = 934)
      ctx.font = "900 22px 'Nunito', sans-serif";
      const bw = ctx.measureText(badgeText).width + 44;
      const rx = 934 - bw;
      roundRect(rx, top + 14, bw, 50, 999);
      ctx.fillStyle = darkMode ? "#ff5a36" : "#152238";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText(badgeText, rx + bw / 2, top + 40);
      ctx.textAlign = "left";
      ctx.restore();
    }

    function drawTop3Frame(t, payload, imgs) {
      // Hareketli pastel gökyüzü arka planı
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#eef6ff");
      bg.addColorStop(0.52, "#f8fbff");
      bg.addColorStop(1, "#fff1ec");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Yumuşak hareketli arka plan bulut halkaları
      const drift = Math.sin(t * 0.9) * 28;
      ctx.save();
      ctx.fillStyle = "rgba(37, 99, 235, 0.08)";
      ctx.beginPath(); ctx.arc(920 + drift, 260, 290, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(255, 90, 54, 0.08)";
      ctx.beginPath(); ctx.arc(160 - drift, 1520, 320, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const hP = easeOutCubic(prog(t, 0.05, 0.55));
      drawBrandHeader(imgs.pirpir, "DEZE WEEK GESPOT", false, hP, (1 - hP) * -26);

      // Başlık
      const tP = easeOutCubic(prog(t, 0.25, 0.55));
      ctx.save();
      ctx.globalAlpha = tP;
      ctx.translate(0, (1 - tP) * 28);
      ctx.font = "700 62px 'Fredoka', sans-serif";
      ctx.textBaseline = "top";
      const lx = 68;
      ctx.fillStyle = "#152238";
      ctx.fillText("3 goedkoopste ", lx, 368);
      const pw = ctx.measureText("3 goedkoopste ").width;
      ctx.fillStyle = "#2563eb";
      ctx.fillText("vliegtickets", lx + pw, 368);
      ctx.fillStyle = "#152238";
      ctx.fillText("vanaf NL & grensstreek", lx, 442);

      ctx.font = "800 28px 'Nunito', sans-serif";
      ctx.fillStyle = "#5b6b84";
      ctx.fillText("Live gecheckte retourprijzen · direct zonder overstap", lx, 524);
      ctx.restore();

      // 3 Fırsat kartı (sırayla zıplayarak gelir)
      const rankColors = ["#ff5a36", "#2563eb", "#0ea5e9"];
      payload.deals.slice(0, 3).forEach((d, i) => {
        const start = 0.85 + i * 0.65;
        const p = easeOutBack(prog(t, start, 0.58));
        const a = easeOutCubic(prog(t, start, 0.35));
        const cy = 592 + i * 214;
        const cw = 866; // 68..934 (sağdaki TikTok butonlarına 146px güvenli boşluk)
        const ch = 186;

        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(68 + cw / 2, cy + ch / 2 + (1 - a) * 44);
        const s = 0.92 + 0.08 * Math.min(1.03, p);
        ctx.scale(s, s);
        ctx.translate(-cw / 2, -ch / 2);

        // Kart gölgesi + beyaz yüzey
        ctx.shadowColor = "rgba(21, 34, 56, 0.09)";
        ctx.shadowBlur = 28;
        ctx.shadowOffsetY = 12;
        roundRect(0, 0, cw, ch, 30);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "#e2eaf6";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // #1 / #2 / #3 rozeti
        roundRect(26, 24, 56, 36, 999);
        ctx.fillStyle = rankColors[i] || "#2563eb";
        ctx.fill();
        ctx.font = "900 20px 'Nunito', sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("#" + (i + 1), 54, 43);
        ctx.textAlign = "left";

        // Vanaf HUB · Direct pili
        const pillText = "Vanaf " + d.hubCode + " · Direct";
        ctx.font = "800 20px 'Nunito', sans-serif";
        const pilW = ctx.measureText(pillText).width + 32;
        roundRect(96, 24, pilW, 36, 999);
        ctx.fillStyle = "#eef4ff";
        ctx.fill();
        ctx.fillStyle = "#2563eb";
        ctx.fillText(pillText, 112, 43);

        // Havayolu logosu
        const logoImg = imgs.logos[i];
        if (logoImg) {
          ctx.save();
          roundRect(96 + pilW + 14, 22, 40, 40, 10);
          ctx.clip();
          ctx.drawImage(logoImg, 96 + pilW + 14, 22, 40, 40);
          ctx.restore();
        }

        // Rota adı
        ctx.font = "700 40px 'Fredoka', sans-serif";
        ctx.fillStyle = "#152238";
        ctx.textBaseline = "top";
        ctx.fillText(d.hubLabel + " → " + d.destLabel, 26, 76);

        // Tarih + havayolu
        ctx.font = "700 24px 'Nunito', sans-serif";
        ctx.fillStyle = "#5b6b84";
        ctx.fillText(d.dateRange + " · " + d.days + " dagen · " + d.airline, 26, 132);

        // Sağda canlı fiyat kutusu (hafif pop animasyonu)
        const pricePop = easeOutBack(prog(t, start + 0.18, 0.45));
        ctx.save();
        ctx.translate(cw - 116, ch / 2);
        ctx.scale(0.85 + 0.15 * pricePop, 0.85 + 0.15 * pricePop);
        roundRect(-92, -56, 184, 112, 24);
        ctx.fillStyle = "#fff1ec";
        ctx.fill();
        ctx.strokeStyle = "#ffd6c9";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "700 50px 'Fredoka', sans-serif";
        ctx.fillStyle = "#ff5a36";
        ctx.fillText("€" + d.priceEur, 0, -10);
        ctx.font = "800 19px 'Nunito', sans-serif";
        ctx.fillStyle = "#5b6b84";
        ctx.fillText("retour p.p.", 0, 32);
        ctx.restore();

        ctx.restore();
      });

      // Alt Comment→DM CTA çubuğu (y = 1280..1424, alt 496px boş — TikTok açıklaması çakışmaz)
      const ctaP = easeOutCubic(prog(t, 3.0, 0.6));
      ctx.save();
      ctx.globalAlpha = ctaP;
      ctx.translate(0, (1 - ctaP) * 34);
      const bx = 68, by = 1282, bw = 866, bh = 138;
      roundRect(bx, by, bw, bh, 30);
      ctx.fillStyle = "#152238";
      ctx.fill();

      ctx.font = "700 32px 'Fredoka', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "top";
      ctx.fillText("Reageer met DEAL voor de link 👇", bx + 32, by + 30);

      ctx.font = "800 23px 'Nunito', sans-serif";
      ctx.fillStyle = "#93c5fd";
      ctx.fillText("Of check direct op vluchtdeal.nl · Telegram @vluchtdealnl", bx + 32, by + 80);

      // Hafif nefes alan mercan düğme
      const pulse = 1 + Math.sin(Math.max(0, t - 3.6) * 5.2) * 0.045;
      ctx.save();
      ctx.translate(bx + bw - 116, by + bh / 2);
      ctx.scale(pulse, pulse);
      roundRect(-84, -32, 168, 64, 999);
      ctx.fillStyle = "#ff5a36";
      ctx.fill();
      ctx.font = "900 24px 'Nunito', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("DEAL →", 0, 1);
      ctx.restore();

      ctx.font = "800 21px 'Nunito', sans-serif";
      ctx.fillStyle = "#64748b";
      ctx.textAlign = "center";
      ctx.fillText("Live gecheckt op " + payload.todayNl + " · prijzen kunnen snel wijzigen", bx + bw / 2, by + bh + 34);
      ctx.textAlign = "left";
      ctx.restore();
    }

    function drawSpotlightFrame(t, payload, imgs) {
      const d = payload.spotlight;
      const kw = payload.spotlightKeyword;

      // Koyu premium gece gökyüzü gradyanı
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0b1936");
      bg.addColorStop(0.55, "#152d5c");
      bg.addColorStop(1, "#2a1d3d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Yumuşak hareketli parıltılar
      const drift = Math.sin(t * 0.85) * 32;
      ctx.save();
      const g1 = ctx.createRadialGradient(840 + drift, 360, 20, 840 + drift, 360, 380);
      g1.addColorStop(0, "rgba(37, 99, 235, 0.35)");
      g1.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

      const g2 = ctx.createRadialGradient(180 - drift, 1460, 20, 180 - drift, 1460, 420);
      g2.addColorStop(0, "rgba(255, 90, 54, 0.28)");
      g2.addColorStop(1, "rgba(255, 90, 54, 0)");
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      ctx.restore();

      const hP = easeOutCubic(prog(t, 0.05, 0.55));
      drawBrandHeader(imgs.pirpir, "VLUCHTDEAL GESPOT", true, hP, (1 - hP) * -26);

      // Ana biniş kartı (x=68, w=866, y=420..1185)
      const cardP = easeOutBack(prog(t, 0.45, 0.65));
      const cardA = easeOutCubic(prog(t, 0.45, 0.4));
      ctx.save();
      ctx.globalAlpha = cardA;
      const cx = 68, cy = 428, cw = 866, ch = 740;
      ctx.translate(cx + cw / 2, cy + ch / 2 + (1 - cardA) * 55);
      const cs = 0.93 + 0.07 * Math.min(1.02, cardP);
      ctx.scale(cs, cs);
      ctx.translate(-cw / 2, -ch / 2);

      ctx.shadowColor = "rgba(0,0,0,0.34)";
      ctx.shadowBlur = 46;
      ctx.shadowOffsetY = 20;
      roundRect(0, 0, cw, ch, 40);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.shadowColor = "transparent";

      // Üst rozet satırı
      const leftBadge = "Vanaf " + d.hubCode + " · Direct Retour";
      ctx.font = "900 24px 'Nunito', sans-serif";
      const lbw = ctx.measureText(leftBadge).width + 44;
      roundRect(44, 44, lbw, 50, 999);
      ctx.fillStyle = "#eef4ff";
      ctx.fill();
      ctx.fillStyle = "#2563eb";
      ctx.textBaseline = "middle";
      ctx.fillText(leftBadge, 66, 70);

      const seenBadge = "Live gecheckt · " + payload.todayNl;
      const sbw = ctx.measureText(seenBadge).width + 40;
      roundRect(cw - 44 - sbw, 44, sbw, 50, 999);
      ctx.fillStyle = "#e6f9ef";
      ctx.fill();
      ctx.fillStyle = "#0e7c47";
      ctx.fillText(seenBadge, cw - 44 - sbw + 20, 70);

      // Rota başlığı + hareketli ok
      const routeA = easeOutCubic(prog(t, 0.95, 0.45));
      ctx.save();
      ctx.globalAlpha = routeA;
      ctx.font = "700 72px 'Fredoka', sans-serif";
      ctx.fillStyle = "#152238";
      ctx.textBaseline = "top";
      ctx.fillText(d.hubLabel, 44, 126);
      const hw = ctx.measureText(d.hubLabel).width;
      ctx.fillStyle = "#2563eb";
      ctx.fillText(" →", 44 + hw, 126);
      ctx.fillStyle = "#152238";
      ctx.fillText(d.destLabel, 44, 206);
      ctx.restore();

      // Sayı sayarak büyüyen dev fiyat kutusu
      const priceP = easeOutCubic(prog(t, 1.45, 0.85));
      const shownPrice = Math.max(1, Math.round(d.priceEur * priceP));
      ctx.save();
      ctx.globalAlpha = easeOutCubic(prog(t, 1.35, 0.35));
      roundRect(44, 314, cw - 88, 196, 30);
      ctx.fillStyle = "#fff1ec";
      ctx.fill();
      ctx.strokeStyle = "#ffd4c7";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.font = "700 122px 'Fredoka', sans-serif";
      ctx.fillStyle = "#ff5a36";
      ctx.textBaseline = "middle";
      ctx.fillText("€" + shownPrice, 82, 416);

      ctx.textAlign = "right";
      ctx.font = "700 36px 'Fredoka', sans-serif";
      ctx.fillStyle = "#152238";
      ctx.fillText("Retour p.p.", cw - 82, 392);
      ctx.font = "800 26px 'Nunito', sans-serif";
      ctx.fillStyle = "#5b6b84";
      ctx.fillText(d.days + " dagen weg", cw - 82, 440);
      ctx.textAlign = "left";
      ctx.restore();

      // Alt bilgi kutuları: REISDATA + VLUCHT (logolu)
      const tileA = easeOutCubic(prog(t, 2.2, 0.45));
      ctx.save();
      ctx.globalAlpha = tileA;
      ctx.translate(0, (1 - tileA) * 20);
      const tw = (cw - 88 - 22) / 2;

      // Sol kutu: REISDATA
      roundRect(44, 540, tw, 152, 24);
      ctx.fillStyle = "#f7faff";
      ctx.fill();
      ctx.strokeStyle = "#e2eaf6";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = "900 20px 'Nunito', sans-serif";
      ctx.fillStyle = "#64748b";
      ctx.textBaseline = "top";
      ctx.fillText("REISDATA", 72, 568);
      ctx.font = "700 34px 'Fredoka', sans-serif";
      ctx.fillStyle = "#152238";
      ctx.fillText(d.dateRange, 72, 608);

      // Sağ kutu: VLUCHT + logo
      const rx = 44 + tw + 22;
      roundRect(rx, 540, tw, 152, 24);
      ctx.fillStyle = "#f7faff";
      ctx.fill();
      ctx.strokeStyle = "#e2eaf6";
      ctx.stroke();
      ctx.font = "900 20px 'Nunito', sans-serif";
      ctx.fillStyle = "#64748b";
      ctx.fillText("VLUCHT", rx + 28, 568);
      let textX = rx + 28;
      if (imgs.spotlightLogo) {
        ctx.save();
        roundRect(rx + 28, 604, 52, 52, 12);
        ctx.clip();
        ctx.drawImage(imgs.spotlightLogo, rx + 28, 604, 52, 52);
        ctx.restore();
        textX += 68;
      }
      ctx.font = "700 29px 'Fredoka', sans-serif";
      ctx.fillStyle = "#152238";
      ctx.fillText("Directe vlucht", textX, 602);
      ctx.font = "800 24px 'Nunito', sans-serif";
      ctx.fillStyle = "#2563eb";
      ctx.fillText(d.airline, textX, 638);
      ctx.restore();

      ctx.restore(); // kart sonu

      // Alt Comment→DM CTA çubuğu (y = 1236..1384, TikTok güvenli alan)
      const ctaP = easeOutCubic(prog(t, 2.85, 0.55));
      ctx.save();
      ctx.globalAlpha = ctaP;
      ctx.translate(0, (1 - ctaP) * 32);
      const bx = 68, by = 1236, bw = 866, bh = 148;
      roundRect(bx, by, bw, bh, 32);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.font = "700 32px 'Fredoka', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textBaseline = "top";
      ctx.fillText("Reageer met " + kw + " 👇", bx + 34, by + 32);
      ctx.font = "800 23px 'Nunito', sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fillText("Dan sturen we je direct de link · vluchtdeal.nl", bx + 34, by + 84);

      const pulse = 1 + Math.sin(Math.max(0, t - 3.4) * 5.2) * 0.05;
      ctx.save();
      ctx.translate(bx + bw - 122, by + bh / 2);
      ctx.scale(pulse, pulse);
      roundRect(-92, -34, 184, 68, 999);
      ctx.fillStyle = "#ff5a36";
      ctx.fill();
      ctx.font = "900 23px 'Nunito', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(kw.slice(0, 10) + " →", 0, 1);
      ctx.restore();

      ctx.restore();
    }

    window.recordReel = async function(mode, payload) {
      await document.fonts.ready;
      const pirpirImg = await loadImg(payload.pirpirDataUri);
      const logos = await Promise.all(payload.deals.map((d) => loadImg(d.airlineLogoDataUri)));
      const spotlightLogo = await loadImg(payload.spotlight.airlineLogoDataUri);
      const imgs = { pirpir: pirpirImg, logos, spotlightLogo };

      const durationSec = 6.5;
      const mime = MediaRecorder.isTypeSupported("video/mp4;codecs=avc1.640028")
        ? "video/mp4;codecs=avc1.640028"
        : MediaRecorder.isTypeSupported("video/mp4")
          ? "video/mp4"
          : "video/webm;codecs=vp9";

      const stream = c.captureStream(30);
      const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6_000_000 });
      const chunks = [];
      rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

      const done = new Promise((resolve) => {
        rec.onstop = async () => {
          const blob = new Blob(chunks, { type: mime });
          const buf = await blob.arrayBuffer();
          const bytes = new Uint8Array(buf);
          let bin = "";
          const step = 0x8000;
          for (let i = 0; i < bytes.length; i += step) {
            bin += String.fromCharCode(...bytes.subarray(i, i + step));
          }
          resolve({ base64: btoa(bin), mime });
        };
      });

      const draw = mode === "top3" ? drawTop3Frame : drawSpotlightFrame;
      draw(0, payload, imgs);
      rec.start(250);

      const t0 = performance.now();
      await new Promise((resolve) => {
        function tick(now) {
          const t = (now - t0) / 1000;
          draw(Math.min(t, durationSec), payload, imgs);
          if (t < durationSec) {
            requestAnimationFrame(tick);
          } else {
            resolve();
          }
        }
        requestAnimationFrame(tick);
      });

      rec.stop();
      return done;
    };
  </script>
</body>
</html>`;
}

function remuxFastStartMp4(filePath) {
  if (!filePath.endsWith(".mp4") || !fs.existsSync("/usr/bin/avconvert")) return;
  const tmpPath = filePath.replace(/\.mp4$/, ".faststart.mp4");
  try {
    execFileSync("/usr/bin/avconvert", ["--source", filePath, "--output", tmpPath, "--preset", "PresetPassthrough", "--replace"], {
      stdio: "ignore",
    });
    fs.renameSync(tmpPath, filePath);
  } catch {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const verified = ensureVerifiedDeals();
  const deals = await Promise.all(
    verified.deals.slice(0, 3).map(async (d) => {
      const airline = d.airline || d.airlines || "Direct";
      const airlineLogoDataUri = d.airlineLogoDataUri || (await fetchAirlineLogoDataUri(airline));
      return {
        ...d,
        hubCode: d.hubCode || d.hub || "NL",
        airline,
        airlineLogoDataUri,
        dateRange: fmtDateRangeNl(d.date, d.returnDate),
        days: daysBetween(d.date, d.returnDate),
      };
    }),
  );
  const spotlight = deals[Math.max(0, Math.min(deals.length - 1, verified.spotlightIdx || 0))];
  const spotlightKeyword = keywordFromCity(spotlight.destLabel);
  const todayNl = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", timeZone: "Europe/Amsterdam" }).format(new Date());

  const pirpirSvg = fs.readFileSync(path.join(ROOT, "assets/characters/pirpir-mutlu.svg"), "utf8");
  const pirpirDataUri = `data:image/svg+xml;base64,${Buffer.from(pirpirSvg, "utf8").toString("base64")}`;

  const payload = { deals, spotlight, spotlightKeyword, todayNl, pirpirDataUri };

  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.setContent(buildRecorderHtml(), { waitUntil: "networkidle" });

    console.log("🎬 1/2: Top 3 animasyonlu Reels/TikTok MP4 videosu kaydediliyor (6.5 sn)...");
    const top3Res = await page.evaluate((p) => window.recordReel("top3", p), payload);
    const ext = top3Res.mime.includes("mp4") ? "mp4" : "webm";
    const top3File = path.join(OUT_DIR, `reel-top3-deals.${ext}`);
    fs.writeFileSync(top3File, Buffer.from(top3Res.base64, "base64"));
    remuxFastStartMp4(top3File);

    console.log("🎬 2/2: Spotlight animasyonlu Reels/TikTok MP4 videosu kaydediliyor (6.5 sn)...");
    const spotRes = await page.evaluate((p) => window.recordReel("spotlight", p), payload);
    const spotFile = path.join(OUT_DIR, `reel-spotlight-deal.${ext}`);
    fs.writeFileSync(spotFile, Buffer.from(spotRes.base64, "base64"));
    remuxFastStartMp4(spotFile);

    const linesTop3 = deals
      .map((d, i) => `${i + 1}️⃣ ${d.hubLabel} → ${d.destLabel}: €${d.priceEur} retour (${d.dateRange} · ${d.airline})`)
      .join("\n");

    const captions = [
      `=== 1) TOP 3 REELS / TIKTOK VIDEO (reel-top3-deals.${ext}) ===`,
      `3 goedkoopste directe retourdeals die we vandaag spotten ✈️👇`,
      ``,
      linesTop3,
      ``,
      `💬 Reageer met DEAL en we sturen je direct de link!`,
      `Of check zelf de live prijzen via de link in bio (vluchtdeal.nl) · Telegram: @vluchtdealnl 📲`,
      ``,
      `#vliegtickets #goedkoopvliegen #vluchtdeal #stedentrip #vakantietips #reizen #dusseldorfairport #eindhovenairport`,
      ``,
      `=== 2) SPOTLIGHT REELS / TIKTOK VIDEO (reel-spotlight-deal.${ext}) ===`,
      `✈️ Direct retour naar ${spotlight.destLabel} voor maar €${spotlight.priceEur}!`,
      ``,
      `🛫 Vertrek: ${spotlight.hubLabel} (${spotlight.hubCode}) — direct met ${spotlight.airline}`,
      `📅 Data: ${spotlight.dateRange} (${spotlight.days} dagen)`,
      `💶 Prijs: €${spotlight.priceEur} retour p.p. (vandaag live gecheckt)`,
      ``,
      `💬 Reageer met ${spotlightKeyword} en je krijgt direct de link in je DM!`,
      `Volg @vluchtdealnl of join ons gratis Telegram-kanaal @vluchtdealnl 🔔`,
      ``,
      `#vliegtickets #${spotlightKeyword.toLowerCase()} #goedkoopvliegen #vluchtdeal #stedentrip #reistips`,
      ``,
    ].join("\n");

    const capFile = path.join(OUT_DIR, "video-captions.txt");
    fs.writeFileSync(capFile, captions, "utf8");

    const kb1 = (fs.statSync(top3File).size / 1024).toFixed(0);
    const kb2 = (fs.statSync(spotFile).size / 1024).toFixed(0);
    console.log(`\n✅ 2 adet 1080×1920 30fps animasyonlu video üretildi (${top3Res.mime}):`);
    console.log(`   - ${top3File} (${kb1} KB)`);
    console.log(`   - ${spotFile} (${kb2} KB)`);
    console.log(`   - ${capFile}\n`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Video üretim hatası:", err);
  process.exit(1);
});
