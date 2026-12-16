import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif, Noto_Naskh_Arabic, Reem_Kufi } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "../globals.css";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument-serif" });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument-sans" });
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], variable: "--font-noto-naskh" });
const kufi = Reem_Kufi({ weight: ["500", "700"], subsets: ["arabic"], variable: "--font-reem-kufi" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return { title: t("title"), description: t("description") };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${serif.variable} ${sans.variable} ${naskh.variable} ${kufi.variable}`}
    >
      <body>
        {/* Only the locale reaches the browser (for Link); messages stay on the server. */}
        <NextIntlClientProvider messages={null}>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
