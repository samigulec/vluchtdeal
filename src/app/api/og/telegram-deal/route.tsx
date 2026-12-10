import { NextResponse, type NextRequest } from "next/server";
import { brand } from "@/config/brand";
import { airlineCodeFrom } from "@/lib/airlines";
import { renderSpotlightDealCard, signTelegramCardQuery } from "@/lib/og-deal-card";

// Günlük otomatik Telegram gönderileri için imzalı 1200×630 biniş kartı PNG'si.
// CRON_SECRET ile HMAC imzası doğrulanır; sahte fiyatlı görsel üretimini engeller.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clean(value: string | null, max = 48): string {
  return (value ?? "").trim().slice(0, max);
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const from = clean(sp.get("from"), 36);
  const to = clean(sp.get("to"), 36);
  const hub = clean(sp.get("hub"), 8);
  const price = clean(sp.get("price"), 16);
  const dates = clean(sp.get("dates"), 36);
  const flight = clean(sp.get("flight"), 42);
  const seen = clean(sp.get("seen"), 32);
  const nights = clean(sp.get("nights"), 24);
  const sig = clean(sp.get("sig"), 64);

  const secret = process.env.CRON_SECRET?.trim();
  if (!secret || !from || !to || !price || !sig) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const canonical = `${from}|${to}|${hub}|${price}|${dates}|${flight}|${seen}|${nights}`;
  const expected = await signTelegramCardQuery(canonical, secret);
  if (sig !== expected) {
    return NextResponse.json({ error: "unauthorized" }, { status: 403 });
  }

  // "Direct · Ryanair" → direkt rozeti + havayolu ayır
  const [firstPart, secondPart] = flight.split(" · ");
  const directBadge = firstPart || "Retour";
  const airlineOnly = secondPart || flight || "Retour";

  return renderSpotlightDealCard({
    badgeText: "Vluchtdeal van de dag",
    originChip: "Retour p.p.",
    seenText: seen || undefined,
    fromCity: from,
    toCity: to,
    fromLabel: "VERTREK",
    toLabel: "BESTEMMING",
    fromCode: hub || undefined,
    directBadge,
    airlineCode: airlineCodeFrom(airlineOnly),
    priceText: price,
    priceSubtext: "Retour p.p.",
    nightsText: nights || undefined,
    infoLeftLabel: dates ? "Reisdata" : undefined,
    infoLeftValue: dates || undefined,
    infoRightLabel: "Maatschappij",
    infoRightValue: airlineOnly,
    footerText: "Gratis dagelijkse vluchtdeals · Telegram @vluchtdealnl",
    domainText: brand.domain,
  });
}
