import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Band, Seal, Wordmark } from "./brand";

// Keys of footer.links; null = no page yet, so plain text.
const COLUMNS = [
  [["classes", "/#classes"], ["how", "/#how"], ["request", "/#how"], ["teach", "/#teach"]],
  [["gsbb", null]],
] as const;

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const name = (await getTranslations("brand"))("name");
  const heads = t.raw("heads") as string[];

  return (
    <footer className="bg-ink text-[#e9e4da]">
      <Band tone="gold-red" />
      <div className="wrap grid gap-12 pt-16 pb-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="grid size-[64px] shrink-0 place-items-center rounded-full bg-paper"><Seal size={56} /></span>
            <Wordmark height={36} cream alt={name} />
          </div>
          <p className="mt-7 max-w-[14em] font-display text-[28px] leading-[1.15] font-bold tracking-[-0.02em] text-cream rtl:font-display rtl:leading-[1.4] rtl:tracking-normal">
            {t("motto")}
          </p>
        </div>
        {COLUMNS.map((links, i) => (
          <div key={heads[i]}>
            <h2 className="mb-4 font-body text-[13px] font-semibold tracking-[0.14em] text-[#8f897d] uppercase rtl:text-sm rtl:tracking-normal">
              {heads[i]}
            </h2>
            <ul className="grid gap-3 text-[15.5px]">
              {links.map(([key, href]) => (
                <li key={key}>{href ? <Link href={href} className="hover:text-gold">{t(`links.${key}`)}</Link> : t(`links.${key}`)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#2c2a26]">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-[13.5px] text-[#8f897d]">
          <span>{t("legal")}</span>
          <span>
            <Link href="/" locale="en" lang="en" hrefLang="en" className="hover:text-cream">English</Link> ·{" "}
            <Link href="/" locale="ar" lang="ar" hrefLang="ar" className="hover:text-cream">العربية</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
