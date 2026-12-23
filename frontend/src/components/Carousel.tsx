"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";

const ARROW =
  "absolute z-10 grid size-10.5 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-lg shadow-ink/25 hover:text-brand";

/** Hàng ngang lướt bằng mũi tên. children là các <li>. perView: hiện mấy ô. arrowTop: mũi tên cách mép trên bao nhiêu */
export function Carousel({
  label,
  perView,
  arrowTop = "50%",
  children,
}: {
  label: string;
  perView: number;
  arrowTop?: string;
  children: React.ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  function update() {
    const el = list.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
    setEdge((old) =>
      old.start === start && old.end === end ? old : { start, end },
    );
  }

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  function move(direction: 1 | -1) {
    const el = list.current;
    if (!el) return;
    const step =
      (el.firstElementChild?.getBoundingClientRect().width ?? 0) + 18; // 18px là khoảng hở giữa 2 ô
    const steps = Math.max(1, Math.round(el.clientWidth / step) - 1); // chừa lại 1 ô cũ cho dễ theo dõi
    el.scrollBy({ left: direction * steps * step, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <ul
        ref={list}
        aria-label={label}
        onScroll={update}
        style={{ "--per-view": perView } as CSSProperties}
        className="flex snap-x snap-mandatory gap-4.5 overflow-x-auto [scrollbar-width:none] *:shrink-0 *:basis-[70%] *:snap-start md:*:basis-[calc((100%-(var(--per-view)-1)*1.125rem)/var(--per-view))]"
      >
        {children}
      </ul>
      {!edge.start && (
        <button
          type="button"
          aria-label="Lùi lại"
          onClick={() => move(-1)}
          style={{ top: arrowTop }}
          className={`${ARROW} -left-5`}
        >
          <ChevronLeft size={21} aria-hidden />
        </button>
      )}
      {!edge.end && (
        <button
          type="button"
          aria-label="Xem tiếp"
          onClick={() => move(1)}
          style={{ top: arrowTop }}
          className={`${ARROW} -right-5`}
        >
          <ChevronRight size={21} aria-hidden />
        </button>
      )}
    </div>
  );
}
