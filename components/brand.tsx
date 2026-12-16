import Image from "next/image";

/** The seal (hem + star). Never mirrored; the name always sits beside it, never inside. */
export function Seal({ size, alt = "", className = "" }: { size: number; alt?: string; className?: string }) {
  return <Image src="/brand/seal.svg" width={size} height={size} alt={alt} className={`shrink-0 ${className}`} />;
}

/** DARSNA | درسنا in a fixed order in every language (§2.2). */
export function Wordmark({ height, cream = false, alt }: { height: number; cream?: boolean; alt: string }) {
  // The wordmark viewBox is 667 × 140.
  return (
    <Image
      src={cream ? "/brand/wordmark-cream.svg" : "/brand/wordmark.svg"}
      width={Math.round((height * 667) / 140)}
      height={height}
      alt={alt}
    />
  );
}

export function Band({ tone = "red-green" }: { tone?: "red-green" | "gold-red" }) {
  return <div aria-hidden className="band" style={{ backgroundImage: `url(/patterns/band-${tone}.svg)` }} />;
}

export function Diamond({ size = 25 }: { size?: number }) {
  return <Image src="/patterns/diamond.svg" width={size} height={size} alt="" aria-hidden className="shrink-0" />;
}

/** Ink = paid, gold = free, outline = open. `summary` is the screen-reader text. */
export function SeatMeter({ paid, free, total = 10, small = false, summary }: {
  paid: number; free: number; total?: number; small?: boolean; summary: string;
}) {
  return (
    <div role="img" aria-label={summary} className="flex gap-[5px]">
      {Array.from({ length: total }, (_, i) => (
        <i
          key={i}
          className={`block border-[1.5px] ${small ? "size-4 rounded-[4px]" : "size-5 rounded-[5px]"} ${
            i < paid ? "border-ink bg-ink" : i < paid + free ? "border-gold bg-gold" : "border-seat"
          }`}
        />
      ))}
    </div>
  );
}

export function SeatLegend({ paid, free, open }: { paid: string; free: string; open: string }) {
  const swatch = "inline-block size-2.5 rounded-[3px] me-1.5 align-[-1px]";
  return (
    <div aria-hidden className="mt-2 flex gap-3.5 text-[12.5px] text-muted">
      <span><i className={`${swatch} bg-ink`} />{paid}</span>
      <span><i className={`${swatch} bg-gold`} />{free}</span>
      <span><i className={`${swatch} shadow-[inset_0_0_0_1.5px_var(--color-seat)]`} />{open}</span>
    </div>
  );
}
