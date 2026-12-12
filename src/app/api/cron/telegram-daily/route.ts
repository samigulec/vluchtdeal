import { NextResponse, type NextRequest } from "next/server";
import { siteUrl } from "@/config/brand";
import { coreCityByCode } from "@/data/airports-core";
import { convert } from "@/lib/currency";
import { getRates } from "@/lib/currency-server";
import { formatDayShort, formatRange } from "@/lib/dates";
import { getDestinationDealsWithMeta, popularRouteLinks } from "@/lib/deals";
import { addDays, todayIso } from "@/lib/search";
import { signTelegramCardQuery } from "@/lib/og-deal-card";
import { isTelegramConfigured } from "@/lib/telegram";

// Cloudflare Workers Cron her akşam 16:30 UTC (17:30 CET) çağırır. CRON_SECRET ile korunur.
// Günün en ucuz gerçek Hollanda gidiş-dönüş uçuş fırsatını seçip Felemenkçe görselli kartla Telegram'a gönderir.
export const maxDuration = 60;
export const dynamic = "force-dynamic";

const HUBS = [
  { code: "AMS", name: "Amsterdam" },
  { code: "EIN", name: "Eindhoven" },
  { code: "RTM", name: "Rotterdam" },
  { code: "DUS", name: "Düsseldorf" },
] as const;

const DEST_CODES: Record<string, string> = {
  ist: "IST",
  ayt: "AYT",
  adb: "ADB",
  esb: "ESB",
  bjv: "BJV",
  dlm: "DLM",
  asr: "ASR",
  gzt: "GZT",
  tzx: "TZX",
  bcn: "BCN",
  fco: "ROM",
  lhr: "LON",
  cdg: "PAR",
  lis: "LIS",
  dxb: "DXB",
};

type Candidate = {
  hubCode: string;
  hubName: string;
  destId: string;
  destCode: string;
  destName: string;
  priceEur: number;
  date: string;
  returnDate: string;
  seenDate?: string;
  stops: number | null;
  airline?: string;
  routeSlugs?: { nereden: string; nereye: string };
};

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const dry = req.nextUrl.searchParams.get("dry") === "1";
  if (!dry && !isTelegramConfigured()) {
    return NextResponse.json({ ok: true, skipped: "telegram_unconfigured" });
  }

  const rates = await getRates();
  const today = todayIso();
  const minDate = addDays(today, 7);
  const minSeenDate = addDays(today, -2);
  const candidates: Candidate[] = [];

  for (const hub of HUBS) {
    const [{ deals }, routeLinks] = await Promise.all([
      getDestinationDealsWithMeta([hub.code], 6000).catch(() => ({ deals: {} })),
      Promise.resolve(popularRouteLinks(hub.code)),
    ]);

    for (const [destId, deal] of Object.entries(deals)) {
      const destCode = DEST_CODES[destId];
      if (!destCode || !deal || !deal.price || !deal.date || !deal.returnDate) continue;
      if (deal.date < minDate || deal.returnDate <= deal.date) continue;
      if (deal.seenDate && deal.seenDate < minSeenDate) continue;
      const firstAirline = deal.airlines?.find((a) => a && a.toUpperCase() !== "MW");
      if (!firstAirline) continue;
      const priceEur = Math.round(convert(deal.price, "EUR", rates));
      if (priceEur < 35 || priceEur > 350) continue;

      candidates.push({
        hubCode: hub.code,
        hubName: hub.name,
        destId,
        destCode,
        destName: coreCityByCode(destCode, "nl"),
        priceEur,
        date: deal.date,
        returnDate: deal.returnDate,
        seenDate: deal.seenDate,
        stops: typeof deal.stops === "number" ? deal.stops : null,
        airline: firstAirline,
        routeSlugs: routeLinks[destId],
      });
    }
  }

  // Direkt uçuşları önceliklendir; yoksa aktarmalılara geç
  const directCandidates = candidates.filter((c) => c.stops === 0);
  const pool = directCandidates.length ? directCandidates : candidates;

  // Her destinasyonun en ucuz kalkışını al, ardından fiyata göre sırala
  const byDest = new Map<string, Candidate>();
  for (const c of pool) {
    const prev = byDest.get(c.destId);
    if (!prev || c.priceEur < prev.priceEur) byDest.set(c.destId, c);
  }
  const ranked = [...byDest.values()].sort((a, b) => a.priceEur - b.priceEur).slice(0, 6);
  if (!ranked.length) {
    return NextResponse.json({ ok: true, skipped: "no_candidates" });
  }

  // Aynı şehri her gün tekrarlamamak için yılın gününe göre en ucuz ilk 5–6 hedef arasında döndür
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  const picked = ranked[dayIndex % ranked.length];

  const base = siteUrl().replace(/\/$/, "");
  const pageUrl = picked.routeSlugs
    ? `${base}/vluchten/${picked.routeSlugs.nereden}/${picked.routeSlugs.nereye}`
    : `${base}/deals`;

  const stopsText = picked.stops === 0 ? "Direct" : picked.stops === null ? "Retour" : `${picked.stops} overstap`;
  const airlinePart = picked.airline ? ` · ${picked.airline}` : "";
  const datesText = formatRange(picked.date, picked.returnDate, "nl-NL");
  const seenText = picked.seenDate ? `Gezien op ${formatDayShort(picked.seenDate, "nl-NL")}` : "";
  const nightsCount = Math.max(
    1,
    Math.round((new Date(`${picked.returnDate}T00:00:00Z`).getTime() - new Date(`${picked.date}T00:00:00Z`).getTime()) / 86_400_000),
  );
  const nightsText = `${nightsCount} dagen weg`;
  const flightInfo = `${stopsText}${airlinePart}`;
  const priceLabel = `€${picked.priceEur}`;

  const canonical = `${picked.hubName}|${picked.destName}|${picked.hubCode}|${priceLabel}|${datesText}|${flightInfo}|${seenText}|${nightsText}`;
  const sig = await signTelegramCardQuery(canonical, secret);
  const cardParams = new URLSearchParams({
    from: picked.hubName,
    to: picked.destName,
    hub: picked.hubCode,
    price: priceLabel,
    dates: datesText,
    flight: flightInfo,
    seen: seenText,
    nights: nightsText,
    sig,
  });
  const photoUrl = `${base}/api/og/telegram-deal?${cardParams.toString()}`;

  const caption = [
    `✈️ Vluchtdeal van de dag: ${picked.hubName} → ${picked.destName} (${picked.hubCode} → ${picked.destCode})`,
    `💶 Vanaf €${picked.priceEur} retour (${stopsText}${airlinePart})`,
    `📅 ${datesText}`,
    seenText ? `🕒 ${seenText}` : null,
    "",
    `👉 Bekijk actuele prijzen: ${pageUrl}`,
  ]
    .filter((x): x is string => x !== null)
    .join("\n");

  if (dry) {
    return NextResponse.json({ ok: true, dry: true, picked, photoUrl, caption });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN!.trim();
  const chatId = process.env.TELEGRAM_CHANNEL_ID!.trim();

  // Önce görselli sendPhoto dene; Telegram görseli indiremezse metin sendMessage'a düş
  try {
    const photoRes = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, photo: photoUrl, caption }),
      signal: AbortSignal.timeout(10_000),
    });
    if (photoRes.ok) {
      return NextResponse.json({ ok: true, mode: "photo", route: `${picked.hubCode}->${picked.destCode}`, priceEur: picked.priceEur });
    }
    const msgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: caption, disable_web_page_preview: false }),
      signal: AbortSignal.timeout(10_000),
    });
    return NextResponse.json(
      { ok: msgRes.ok, mode: "message_fallback", status: msgRes.status, route: `${picked.hubCode}->${picked.destCode}`, priceEur: picked.priceEur },
      { status: msgRes.ok ? 200 : 502 },
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }
}
