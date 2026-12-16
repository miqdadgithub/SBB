import Image, { getImageProps } from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Diamond, SeatMeter } from "@/components/brand";
import { CourseTicker } from "@/components/course-ticker";
import { num } from "@/lib/num";

// shortcut: sample numbers and classes until the database exists (README "Main data tables").
const STATS = [["lessons", 2480], ["freeSeats", 316], ["teachers", 58], ["countries", 14]] as const;
// Photos: Pexels (free licence). One cloth per subject family (§4 rule 3): languages, sciences, skills.
const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
const CLOTH = {
  languages: { cloth: "wax-zigzag", tile: 28 },
  sciences: { cloth: "tatreez-linen", tile: 70 },
  skills: { cloth: "wax-eye", tile: 32 },
};
// Same order as classes.items in messages.
const CLASSES = [
  { photo: pexels(1797161), family: "languages", price: 40, paid: 7, free: 3 }, // Italian: the Colosseum
  { photo: pexels(10424708), family: "sciences", price: 35, paid: 5, free: 4 }, // Physics: Newton's cradle
  { photo: pexels(10816120), family: "skills", price: 45, paid: 4, free: 2 }, // Python: Python code
  { photo: pexels(19736357), family: "languages", price: 40, paid: 6, free: 2 }, // English: Westminster
  { photo: pexels(35087840), family: "languages", price: 30, paid: 3, free: 3 }, // Arabic: handwriting
  { photo: pexels(6256066), family: "sciences", price: 35, paid: 5, free: 3 }, // Maths: chalkboard
] as const;
// The free-seat room: P paid, F free, O open. The caption counts come from this string.
const ROOM = "PFPPOPFOPPFO";
// shortcut: unlicensed news photo, hotlinked as on the old GSBB site. Replace with a licensed or
// consented photo (self-hosted, so visitors' browsers don't call a third party) before launch.
const HERO_PHOTO = "https://imgix.bustle.com/mic/hx6idm47zn2naklwjtfidoloeq25jmxek9nqfmqx0i8ipozxrqtuppnmx6vofd6d.jpg?w=1800&q=75&auto=format";

const SECTION = "py-16 lg:py-24";
const H2 = "text-[34px] leading-[1.05] lg:text-[48px] rtl:text-3xl rtl:leading-[1.3] rtl:lg:text-[46px]";
type Item = { level: string; title: string; teacher: string; when: string; initial: string; starts: string };

export default async function Home() {
  const t = await getTranslations();
  const locale = await getLocale();
  const n = (v: number, o?: Intl.NumberFormatOptions) => num(locale, v, o);
  const seats = (paid: number, free: number, total = 10) =>
    t("seats.summary", { paid: n(paid), free: n(free), open: n(total - paid - free), total: n(total) });
  const roomCount = (c: string) => n([...ROOM].filter((x) => x === c).length);
  const heroImg = getImageProps({ src: HERO_PHOTO, alt: "", width: 1800, height: 1200, quality: 75 }).props.src;
  const items = t.raw("classes.items") as Item[];
  const arrow = <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div role="img" aria-label={t("hero.photoAlt")} className="hero-photo" style={{ "--hero-img": `url(${heroImg})` } as React.CSSProperties} />
        <span className="absolute end-4 top-3 z-10 rounded-full bg-ink/55 px-2.5 py-0.5 text-[11.5px] text-white lg:top-auto lg:bottom-3.5 lg:end-5">
          {t("hero.photoCredit")}
        </span>
        <div className="wrap relative grid items-center gap-10 pt-2 pb-16 lg:min-h-[640px] lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:pt-16 lg:pb-[72px]">
          <div>
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1 className="mt-5 mb-6 text-[44px] leading-[1] lg:text-[72px] rtl:text-[40px] rtl:leading-[1.25] rtl:lg:text-[68px]">
              {t("hero.titleStart")}
              <br />
              <em className="text-red not-italic">{t("hero.titleEm")}</em> {t("hero.titleEnd")}
            </h1>
            <p className="mb-8 max-w-[32em] text-lg leading-[1.55] text-muted lg:text-xl">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/#classes" className="btn btn-ink">{t("hero.find")} {arrow}</Link>
              <Link href="/#how" className="btn bg-paper">{t("hero.how")}</Link>
            </div>
          </div>
          <div className="hidden self-stretch lg:relative lg:block">
            <div className="absolute end-0 bottom-0">
              <CourseTicker
                courses={items.map((c, i) => ({
                  title: c.title, starts: c.starts, photo: CLASSES[i].photo,
                  paid: CLASSES[i].paid, free: CLASSES[i].free, summary: seats(CLASSES[i].paid, CLASSES[i].free),
                }))}
                labels={{
                  label: t("hero.ticker.label"), pause: t("hero.ticker.pause"), play: t("hero.ticker.play"),
                  show: items.map((c) => t("hero.ticker.show", { title: c.title })),
                  paid: t("seats.paid"), free: t("seats.free"), open: t("seats.open"),
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact numbers */}
      <section aria-labelledby="stats-h" className="border-y border-line">
        <h2 id="stats-h" className="sr-only">{t("stats.label")}</h2>
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {STATS.map(([key, value]) => (
            <div key={key} className="flex flex-col-reverse py-7 lg:border-s lg:border-line lg:px-[26px] lg:py-[34px] lg:first:border-s-0 lg:first:ps-0">
              <dt className="mt-2 text-[15.5px] text-muted">{t(`stats.${key}`)}</dt>
              <dd className="font-display text-[40px] leading-none font-bold tracking-[-0.03em] lg:text-[56px] rtl:font-body rtl:tracking-normal rtl:lg:text-[52px]">{n(value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works: one classroom, two kinds of seat */}
      <section id="how" className={`${SECTION} scroll-mt-4 bg-soft`}>
        <div className="wrap">
          <h2 className={`max-w-[15em] ${H2}`}>{t("how.title")}</h2>
          <p className="mt-5 mb-12 max-w-[38em] text-lg leading-[1.6] text-muted">{t("how.text")}</p>
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            <figure className="rounded-[28px] border border-line bg-paper p-6 lg:p-9">
              <div aria-hidden className="grid grid-cols-6 gap-2 lg:gap-3">
                {[...ROOM].map((seat, i) => (
                  <i
                    key={i}
                    className={`grid aspect-square place-items-center rounded-xl text-xs not-italic ${
                      seat === "P" ? "bg-ink" : seat === "F" ? "bg-gold text-[#3a2a00]" : "border-2 border-dashed border-[#d9d1c2]"
                    }`}
                  >
                    {seat === "F" && "✦"}
                  </i>
                ))}
              </div>
              <figcaption className="mt-5 flex justify-between text-sm text-muted">
                <span>{t("how.room.paid", { n: roomCount("P") })}</span>
                <span>{t("how.room.free", { n: roomCount("F") })}</span>
                <span>{t("how.room.open", { n: roomCount("O") })}</span>
              </figcaption>
              <div className="mt-6 flex items-center gap-4 rounded-2xl border-[1.5px] border-dashed border-gold bg-gold-wash px-5 py-4">
                <Diamond size={30} />
                <div>
                  <p className="text-[13px] font-semibold text-gold-ink">{t("how.receiptLabel")}</p>
                  <p className="font-bold">{t("how.receipt")}</p>
                </div>
              </div>
            </figure>
            <ol className="grid gap-4">
              {(t.raw("how.steps") as [string, string][]).map(([title, text], i) => (
                <li key={title} className="relative flex gap-5 rounded-card border border-line bg-paper p-6 pe-14">
                  <span className="absolute end-5 top-5"><Diamond size={22} /></span>
                  <span aria-hidden className="w-9 shrink-0 font-display text-[44px] leading-[.9] font-bold text-red rtl:font-body">{n(i + 1)}</span>
                  <div>
                    <h3 className="mb-1.5 font-body text-[19px] font-semibold tracking-normal">{title}</h3>
                    <p className="leading-[1.55] text-muted">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className={`${SECTION} scroll-mt-4`}>
        <div className="wrap">
          <h2 className={`mb-10 ${H2}`}>{t("classes.title")}</h2>
          <ul className="-mx-5 flex snap-x gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
            {items.map((c, i) => {
              const { photo, family, price, paid, free } = CLASSES[i];
              const { cloth, tile } = CLOTH[family];
              return (
                <li key={c.title} className="relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-card border border-line bg-paper md:w-auto">
                  <div aria-hidden className="relative h-[170px]">
                    <Image src={photo} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw" className="object-cover" />
                    <span className="absolute start-4 top-4 rounded-full bg-paper px-3 py-[5px] text-[13px] font-semibold">{c.level}</span>
                  </div>
                  <div aria-hidden className="h-3" style={{ backgroundImage: `url(/patterns/${cloth}.svg)`, backgroundSize: tile }} />
                  <div className="flex grow flex-col px-6 pt-5 pb-6">
                    <p className="text-xs font-semibold tracking-[.12em] text-green uppercase rtl:text-[13.5px] rtl:tracking-normal">{c.when}</p>
                    <h3 className="mt-1.5 font-body text-[20px] font-semibold tracking-normal">
                      <span className="sr-only">{t("classes.level")} {c.level}: </span>{c.title}
                    </h3>
                    <p className="mt-3 mb-4 flex items-center gap-2.5 text-[14.5px] text-muted">
                      <span aria-hidden className="relative grid size-[30px] place-items-center rounded-full bg-soft text-[13px] font-semibold text-ink">
                        {c.initial}
                        <span className="absolute -end-1 -bottom-[3px] grid size-3.5 place-items-center rounded-full bg-green text-[9px] text-white">✓</span>
                      </span>
                      {c.teacher}
                      <span className="sr-only">({t("classes.verified")})</span>
                    </p>
                    <SeatMeter small paid={paid} free={free} summary={seats(paid, free)} />
                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4 [margin-top:max(1rem,auto)]">
                      <p className="text-[17px] font-semibold">
                        {n(price, { style: "currency", currency: "EUR", maximumFractionDigits: 0 })}{" "}
                        <small className="text-[13.5px] font-normal text-muted">{t("classes.orFree")}</small>
                      </p>
                      <Link href="/join" className="btn px-4 py-2 text-sm">{t("classes.reserve")}</Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* A student's voice */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="absolute inset-0 opacity-[.38]" style={{ backgroundImage: "url(/patterns/tatreez-black.svg)", backgroundSize: 175 }} />
        <figure className="wrap relative grid items-center gap-8 py-16 lg:grid-cols-[1fr_2.2fr] lg:gap-[60px] lg:py-[110px]">
          {/* Placeholder until a real student's photo, used with their (and a guardian's) written consent. */}
          <div aria-hidden className="relative grid size-[130px] place-items-center justify-self-center overflow-hidden rounded-full border-[6px] border-cream bg-[#2a2723] lg:size-[250px]">
            <svg viewBox="0 0 100 100" className="size-[70%] fill-[#4a463f]">
              <circle cx="50" cy="38" r="17" />
              <path d="M16 96c2-22 17-33 34-33s32 11 34 33z" />
            </svg>
            <span className="absolute inset-x-0 bottom-[16%] hidden text-center text-[13px] text-[#c9c1b3] lg:block">{t("quote.photo")}</span>
          </div>
          <div>
            <blockquote className="font-display text-[26px] leading-[1.25] font-semibold tracking-[-0.02em] lg:text-[38px] rtl:text-2xl rtl:leading-[1.55] rtl:font-medium rtl:tracking-normal rtl:lg:text-[38px]">
              {t("quote.text")}
            </blockquote>
            <figcaption className="mt-6 text-base text-[#d9d2c3]">{t("quote.cite")}</figcaption>
          </div>
        </figure>
      </section>

      {/* Teach */}
      <section id="teach" className={`${SECTION} scroll-mt-4`}>
        <div className="wrap">
          <div className="flex flex-col gap-8 rounded-[30px] bg-soft p-7 lg:flex-row lg:items-center lg:justify-between lg:p-14">
            <div className="max-w-[34em]">
              <h2 className={H2}>{t("teach.title")}</h2>
              <p className="mt-4 text-lg leading-[1.55] text-muted">{t("teach.text")}</p>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {(t.raw("teach.facts") as string[]).map((fact) => (
                  <li key={fact}><span aria-hidden className="me-2 text-xs font-bold text-red">✕</span>{fact}</li>
                ))}
              </ul>
            </div>
            <Link href="/teach" className="btn btn-ink self-start lg:self-center">{t("teach.cta")} {arrow}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
