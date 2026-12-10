import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { LoginModalProvider } from "@/components/auth/LoginModal";
import { getRates } from "@/lib/currency-server";
import { brand, siteUrl } from "@/config/brand";
import { isAffiliate } from "@/config/affiliate";
import { baloo, fredoka, nunito } from "@/config/fonts";
import { routing } from "@/i18n/routing";
import { OutboundTracker } from "@/components/OutboundTracker";
import { ConsentBanner } from "@/components/ConsentBanner";

import "../globals.css";

/** Google Ads kimliği (AW-123456789): Cloudflare build değişkeni NEXT_PUBLIC_GOOGLE_ADS_ID. Biçimi bozuksa yok sayılır. */
const googleAdsId = () => {
  const v = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  return v && /^AW-\d+$/.test(v) ? v : null;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const OG_LOCALE: Record<string, string> = { tr: "tr_TR", en: "en_GB", nl: "nl_NL", de: "de_DE", fr: "fr_FR", es: "es_ES", it: "it_IT" };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  return {
    metadataBase: new URL(siteUrl()),
    // Hollandaca ana sayfada yüksek hacimli "Goedkope vliegtickets vergelijken" başlığı, diğer dillerde hero başlığı
    title: {
      default: `${brand.name} — ${locale === "nl" ? t("metaTitle") : t("hero.title")}`,
      template: `${brand.name} — %s`,
    },
    description: t(isAffiliate() ? "metaDescriptionAff" : "metaDescription"),
    // WhatsApp, iMessage, Telegram, X ve Facebook önizlemesi: dile göre görsel (public/og, scripts/og-images.py ile üretilir)
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: OG_LOCALE[locale] ?? "nl_NL",
      images: [{ url: `/og/home-${locale}.png`, width: 1200, height: 630, alt: `${brand.name} — ${t("hero.title")}` }],
    },
    twitter: { card: "summary_large_image", images: [`/og/home-${locale}.png`] },
    other: { "p:domain_verify": "c3d63d5ba150e94b96bef6b892dee93d" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const rates = await getRates();
  return (
    <html lang={locale} className={`${fredoka.variable} ${baloo.variable} ${nunito.variable}`}>
      <head>
        {/* Google etiketi (GA4 + isteğe bağlı Google Ads): yalnızca gerçek canlı alan adında (vluchtdeal.nl / www.vluchtdeal.nl)
            yüklenir; localhost, E2E ve önizlemeler ölçümü kirletmez. Consent Mode v2: izin verilene kadar çerezsiz (denied). */}
        {process.env.NODE_ENV === "production" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(){var h=location.hostname;if(h!=="www.vluchtdeal.nl"&&h!=="vluchtdeal.nl")return;window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=null;try{c=localStorage.getItem('vd-consent')}catch(e){}var g=c==='granted'?'granted':'denied';gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,wait_for_update:500});gtag('js',new Date());gtag('config','G-DWSDH6GMSF');var a=${JSON.stringify(googleAdsId())};if(a)gtag('config',a);var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=G-DWSDH6GMSF';document.head.appendChild(s);})();`,
            }}
          />
        )}
      </head>
      <body>
        <NextIntlClientProvider>
          <CurrencyProvider rates={rates}>
            <LoginModalProvider>{children}</LoginModalProvider>
            <OutboundTracker />
            <ConsentBanner />
          </CurrencyProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
