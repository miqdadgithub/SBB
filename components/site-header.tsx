import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Band, Seal, Wordmark } from "./brand";

export async function SiteHeader() {
  const t = await getTranslations();
  const other = (await getLocale()) === "ar" ? "en" : "ar";
  // Community gets a link when its page exists.
  const nav = [
    ["/#classes", t("nav.classes")],
    ["/#free-seat", t("nav.mission")],
    ["/#how", t("nav.how")],
  ] as const;
  const navLinks = nav.map(([href, label]) => (
    <Link key={href} href={href} className="hover:text-red">{label}</Link>
  ));
  // shortcut: the switch always lands on the other language's home page; use usePathname once there are more pages.
  const langSwitch = (
    <Link
      href="/"
      locale={other}
      hrefLang={other}
      lang={other}
      className="rounded-full border border-line px-3.5 py-1.5 text-[15px] text-muted ltr:font-[family-name:var(--font-noto-naskh)] rtl:font-[family-name:var(--font-instrument-sans)]"
    >
      {t("nav.switchTo")}
    </Link>
  );

  return (
    <>
      <div className="bg-ink px-4 py-2.5 text-center text-sm text-cream">
        {t("announcement.text")} ·{" "}
        <Link href="/#free-seat" className="font-semibold text-gold underline-offset-4 hover:underline">
          {t("announcement.link")}
        </Link>
      </div>
      <header>
        <div className="wrap flex h-[72px] items-center gap-4 lg:h-[84px] lg:gap-8">
          <Link href="/" aria-label={t("brand.home")} className="flex items-center gap-3">
            <Seal size={46} />
            <span className="hidden w-[100px] min-[370px]:block sm:w-[162px]"><Wordmark height={34} alt="" /></span>
          </Link>
          <nav aria-label={t("nav.label")} className="ms-auto hidden gap-[30px] lg:flex">{navLinks}</nav>
          <div className="ms-auto flex items-center gap-2.5 sm:gap-3.5 lg:ms-0">
            <span className="hidden sm:inline">{langSwitch}</span>
            <Link href="/sign-in" className="hidden hover:text-red sm:inline">{t("nav.signIn")}</Link>
            <Link href="/join" className="btn btn-ink px-5 py-2.5 text-[15px]">{t("nav.join")}</Link>
            <details className="group relative lg:hidden">
              <summary className="cursor-pointer list-none rounded-full border border-line px-4 py-2.5 text-[15px] [&::-webkit-details-marker]:hidden">
                {t("nav.menu")}
              </summary>
              <nav
                aria-label={t("nav.label")}
                className="absolute end-0 top-full z-20 mt-2 grid w-60 gap-1 rounded-2xl bg-paper p-3 text-lg shadow-float [&>a]:rounded-xl [&>a]:px-3 [&>a]:py-2.5"
              >
                {navLinks}
                <Link href="/sign-in">{t("nav.signIn")}</Link>
                <span className="px-3 pt-2 sm:hidden">{langSwitch}</span>
              </nav>
            </details>
          </div>
        </div>
      </header>
      <Band />
    </>
  );
}
