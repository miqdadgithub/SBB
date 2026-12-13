import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Band, Seal, Wordmark } from "./brand";

// Same shape as footer.links in messages; null = that page does not exist yet, so no link.
const HREFS = [["/#classes", "/#free-seat", "/#how"], [null, null, null], ["/#free-seat", null, null]];

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const name = (await getTranslations("brand"))("name");
  const heads = t.raw("heads") as string[];
  const links = t.raw("links") as string[][];

  return (
    <footer className="bg-ink text-[#e9e4da]">
      <Band tone="gold-red" />
      <div className="wrap grid gap-10 pt-16 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-[18px] flex items-center gap-4">
            <span className="grid size-[72px] shrink-0 place-items-center rounded-full bg-paper"><Seal size={64} /></span>
            <Wordmark height={40} cream alt={name} />
          </div>
          <p className="max-w-[26em] text-[15px] leading-relaxed text-[#aaa395]">{t("about")}</p>
        </div>
        {heads.map((head, i) => (
          <div key={head}>
            <h2 className="mb-3.5 font-body text-[13px] font-semibold tracking-[0.14em] text-[#8f897d] uppercase rtl:text-sm rtl:tracking-normal">
              {head}
            </h2>
            <ul className="grid gap-2.5 text-[15.5px]">
              {links[i].map((label, j) => (
                <li key={label}>{HREFS[i][j] ? <Link href={HREFS[i][j]!} className="hover:text-gold">{label}</Link> : label}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-[#2c2a26]">
        <div className="wrap flex flex-wrap justify-between gap-3 py-5 text-[13.5px] text-[#8f897d]">
          <span>{t("legal")}</span>
          <span>
            <Link href="/" locale="en" lang="en" hrefLang="en">English</Link> ·{" "}
            <Link href="/" locale="ar" lang="ar" hrefLang="ar">العربية</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
