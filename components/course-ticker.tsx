"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SeatLegend, SeatMeter } from "./brand";

export type TickerCourse = { title: string; starts: string; photo: string; paid: number; free: number; summary: string };
type Labels = { label: string; pause: string; play: string; show: string[]; paid: string; free: string; open: string };

/** The hero card: one upcoming class at a time, turning every 5 s (WCAG 2.2.2: pausable, stops on hover/focus). */
export function CourseTicker({ courses, labels }: { courses: TickerCourse[]; labels: Labels }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (paused || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % courses.length), 5000);
    return () => clearInterval(id);
  }, [paused, held, courses.length]);

  const c = courses[i];
  return (
    <section
      aria-label={labels.label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="w-[330px] rounded-[18px] bg-paper p-4 shadow-float"
    >
      <div key={i} aria-live={paused ? "polite" : "off"} className="animate-[fade-in_.5s_ease]">
        <div className="flex items-center gap-3.5">
          <Image src={c.photo} alt="" width={64} height={64} className="size-16 shrink-0 rounded-xl object-cover" />
          <div>
            <p className="text-xs font-semibold tracking-[.12em] text-green uppercase rtl:text-[13.5px] rtl:tracking-normal">{c.starts}</p>
            <p className="mt-0.5 text-[16.5px] leading-snug font-bold">{c.title}</p>
          </div>
        </div>
        <div className="mt-3.5"><SeatMeter paid={c.paid} free={c.free} summary={c.summary} /></div>
      </div>
      <SeatLegend paid={labels.paid} free={labels.free} open={labels.open} />
      <div className="mt-2 -mb-1 flex items-center justify-between">
        <div className="-ms-2 flex">
          {courses.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={labels.show[k]}
              aria-current={k === i}
              onClick={() => setI(k)}
              className="group grid size-6 place-items-center"
            >
              <span className="size-2 rounded-full bg-seat transition-colors group-aria-[current=true]:bg-ink" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? labels.play : labels.pause}
          className="grid size-7 place-items-center rounded-full text-[11px] text-muted hover:bg-soft"
        >
          <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
        </button>
      </div>
    </section>
  );
}
