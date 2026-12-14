"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Phones only: a dot per card under a swipe row (components/ui/swipe.ts), with the current card's
 * dot stretched, so visitors can see there is more to swipe. Place it right after the row.
 * Decorative: screen readers already hear the list and its item count.
 */
export function SwipeDots({ count, className = "" }: { count: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const row = ref.current?.previousElementSibling as HTMLElement | null;
    if (!row) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = row.firstElementChild as HTMLElement | null;
        if (!first) return;
        // Card width plus the gap: the distance between two cards' left edges.
        const step = (first.nextElementSibling as HTMLElement | null)?.offsetLeft
          ? (first.nextElementSibling as HTMLElement).offsetLeft - first.offsetLeft
          : first.offsetWidth;
        setActive(Math.min(count - 1, Math.max(0, Math.round(row.scrollLeft / step))));
      });
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      row.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [count]);

  return (
    <div ref={ref} aria-hidden className={`mt-3 flex justify-center gap-1.5 sm:hidden ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`h-2 rounded-pill transition-all duration-300 ${i === active ? "w-5 bg-ink" : "w-2 bg-ink/25"}`}
        />
      ))}
    </div>
  );
}
