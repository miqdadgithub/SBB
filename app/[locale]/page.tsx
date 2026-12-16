import Image, { getImageProps } from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Diamond, SeatLegend, SeatMeter } from "@/components/brand";
import { num } from "@/lib/num";

// shortcut: sample numbers and classes until the database exists (README "Main data tables").
const STATS = [["lessons", 2480], ["freeSeats", 316], ["teachers", 58], ["countries", 14]] as const;
// Photos: Pexels (free licence). The cloth strip under each keeps one cloth per subject family (§4 rule 3).
const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
const CLASSES = [
  { photo: pexels(105066), cloth: "wax-zigzag", tile: 28, price: 40, paid: 7, free: 3 },
  { photo: pexels(10424708), cloth: "tatreez-linen", tile: 70, price: 35, paid: 5, free: 4 },
  { photo: pexels(10816120), cloth: "wax-eye", tile: 32, price: 45, paid: 4, free: 2 },
];
// The free-seat room: P paid, F free, O open. The caption counts come from this string.
const ROOM = "PFPPOPFOPPFO";
// shortcut: unlicensed news photo, hotlinked as on the old GSBB site. Replace with a licensed or
// consented photo (self-hosted, so visitors' browsers don't call a third party) before launch.
const HERO_PHOTO = "https://imgix.bustle.com/mic/hx6idm47zn2naklwjtfidoloeq25jmxek9nqfmqx0i8ipozxrqtuppnmx6vofd6d.jpg?w=1800&q=75&auto=format";

const SECTION = "py-16 lg:py-24";
const H2 = "text-4xl leading-[1.02] lg:text-[58px] rtl:text-3xl rtl:leading-[1.3] rtl:lg:text-[48px]";

export default async function Home() {
  const t = await getTranslations();
  const locale = await getLocale();
  const n = (v: number, o?: Intl.NumberFormatOptions) => num(locale, v, o);
  const seats = (paid: number, free: number, total = 10) =>
    t("seats.summary", { paid: n(paid), free: n(free), open: n(total - paid - free), total: n(total) });
  const roomCount = (c: string) => n([...ROOM].filter((x) => x === c).length);
  const heroImg = getImageProps({ src: HERO_PHOTO, alt: "", width: 1800, height: 1200, quality: 75 }).props.src;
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
            <h1 className="mt-[18px] mb-[22px] text-5xl leading-[.98] tracking-[-.01em] lg:text-[84px] rtl:text-[40px] rtl:leading-[1.25] rtl:lg:text-[68px]">
              {t("hero.titleStart")}
              <br />
              <em className="text-red italic rtl:not-italic">{t("hero.titleEm")}</em> {t("hero.titleEnd")}
            </h1>
            <p className="mb-[30px] max-w-[34em] text-lg leading-[1.55] text-muted lg:text-xl">{t("hero.lede")}</p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/#classes" className="btn btn-ink">{t("hero.find")} {arrow}</Link>
              <Link href="/#how" className="btn bg-paper">{t("hero.how")}</Link>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-[22px] gap-y-2 text-[14.5px] text-muted">
              {(t.raw("hero.trust") as string[]).map((item) => (
                <li key={item}><span aria-hidden className="me-2 text-xs font-bold text-red">✕</span>{item}</li>
              ))}
            </ul>
          </div>
          <div className="hidden self-stretch lg:relative lg:block">
            <div className="absolute end-0 bottom-0 w-[300px] rounded-[18px] bg-paper px-[18px] py-4 shadow-float">
              <p className="text-xs font-semibold tracking-[.12em] text-green uppercase rtl:text-[13.5px] rtl:tracking-normal">{t("hero.seatStarts")}</p>
              <p className="mt-1 mb-2.5 text-[17px] font-bold">{t("hero.seatClass")}</p>
              <SeatMeter paid={6} free={3} summary={seats(6, 3)} />
              <SeatLegend paid={t("seats.paid")} free={t("seats.free")} open={t("seats.open")} />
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
              <dd className="font-display text-[44px] leading-none lg:text-[64px] rtl:font-body rtl:text-[40px] rtl:font-bold rtl:lg:text-[56px]">{n(value)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* How it works */}
      <section id="how" className={`${SECTION} scroll-mt-4 bg-soft`}>
        <div className="wrap">
          <div className="mb-[46px] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <p className="eyebrow">{t("how.eyebrow")}</p>
              <h2 className={`mt-3 max-w-[17em] ${H2}`}>{t("how.title")}</h2>
            </div>
            <p className="max-w-[30em] text-[17.5px] leading-[1.55] text-muted">{t("how.text")}</p>
          </div>
          <ol className="grid gap-[26px] md:grid-cols-2 lg:grid-cols-3">
            {(t.raw("how.steps") as [string, string][]).map(([title, text], i) => (
              <li key={title} className="relative overflow-hidden rounded-card border border-line bg-paper p-[30px]">
                <span className="absolute end-[22px] top-[26px]"><Diamond /></span>
                <span aria-hidden className="block font-display text-[90px] leading-[.8] text-red rtl:font-body rtl:text-[70px] rtl:leading-none rtl:font-bold">{n(i + 1)}</span>
                <h3 className="mt-[22px] mb-2 font-body text-[21px] font-semibold">{title}</h3>
                <p className="leading-[1.55] text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The free seat */}
      <section id="free-seat" className={`${SECTION} scroll-mt-4`}>
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-[70px]">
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
              <span>{t("feature.room.paid", { n: roomCount("P") })}</span>
              <span>{t("feature.room.free", { n: roomCount("F") })}</span>
              <span>{t("feature.room.open", { n: roomCount("O") })}</span>
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow">{t("feature.eyebrow")}</p>
            <h2 className="mt-3 mb-5 text-4xl leading-[1.04] lg:text-[54px] rtl:text-3xl rtl:leading-[1.35] rtl:lg:text-[44px]">{t("feature.title")}</h2>
            <p className="text-lg leading-[1.6] text-muted">{t("feature.text")}</p>
            <div className="mt-[26px] flex items-center gap-4 rounded-2xl border-[1.5px] border-dashed border-gold bg-gold-wash px-5 py-[18px]">
              <Diamond size={30} />
              <div>
                <p className="eyebrow text-gold-ink">{t("feature.receiptLabel")}</p>
                <p className="text-[17px] font-bold">{t("feature.receipt")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classes */}
      <section id="classes" className={`${SECTION} scroll-mt-4 bg-soft`}>
        <div className="wrap">
          <p className="eyebrow">{t("classes.eyebrow")}</p>
          <h2 className={`mt-3 mb-[46px] ${H2}`}>{t("classes.title")}</h2>
          <ul className="-mx-5 flex snap-x gap-[26px] overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
            {(t.raw("classes.items") as { level: string; title: string; teacher: string; when: string; initial: string }[]).map((c, i) => {
              const { photo, cloth, tile, price, paid, free } = CLASSES[i];
              return (
                <li key={c.title} className="relative w-[85%] shrink-0 snap-start overflow-hidden rounded-card border border-line bg-paper md:w-auto">
                  <div aria-hidden className="relative h-[160px]">
                    <Image src={photo} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 85vw" className="object-cover" />
                    <span className="absolute start-4 top-4 rounded-full bg-paper px-3 py-[5px] text-[13px] font-semibold">{c.level}</span>
                  </div>
                  <div aria-hidden className="h-3" style={{ backgroundImage: `url(/patterns/${cloth}.svg)`, backgroundSize: tile }} />
                  <div className="px-6 pt-[22px] pb-6">
                    <p className="text-xs font-semibold tracking-[.12em] text-green uppercase rtl:text-[13.5px] rtl:tracking-normal">{c.when}</p>
                    <h3 className="mt-1.5 mb-1 font-body text-[21px] font-semibold">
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
                    <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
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
            <blockquote className="font-display text-[28px] leading-[1.18] lg:text-[46px] rtl:text-2xl rtl:leading-[1.55] rtl:font-medium rtl:lg:text-[38px]">
              {t("quote.text")}
            </blockquote>
            <figcaption className="mt-6 text-base text-[#d9d2c3]">{t("quote.cite")}</figcaption>
          </div>
        </figure>
      </section>

      {/* Teach */}
      <section className={SECTION}>
        <div className="wrap">
          <div className="grid items-center gap-10 rounded-[30px] border border-line p-6 lg:grid-cols-[1.2fr_1fr] lg:gap-[60px] lg:p-14">
            <div>
              <p className="eyebrow">{t("teach.eyebrow")}</p>
              <h2 className="mt-3 mb-3.5 text-4xl leading-[1.05] lg:text-[52px] rtl:text-3xl rtl:leading-[1.35] rtl:lg:text-[42px]">{t("teach.title")}</h2>
              <p className="mb-[26px] text-[17.5px] leading-[1.55] text-muted">{t("teach.text")}</p>
              <Link href="/teach" className="btn btn-ink">{t("teach.cta")}</Link>
            </div>
            <ol className="grid gap-3.5">
              {(t.raw("teach.steps") as string[]).map((step, i) => (
                <li key={step} className="flex items-center gap-3.5 rounded-[14px] bg-soft px-4 py-3.5 text-[16.5px]">
                  <span aria-hidden className="min-w-7 font-display text-[28px] text-red rtl:font-body">{n(i + 1)}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
