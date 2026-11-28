"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, CalendarDays, Code2, Users } from "lucide-react";

const NUMBERS = [
  { to: 260, label: "PDS problems", Icon: Code2 },
  { to: 17, label: "Articles published", Icon: BookOpen },
  { to: 15, label: "Events run", Icon: CalendarDays },
  { to: 7000, label: "Community members", Icon: Users },
];

const DURATION = 1800; // ms per counter
const STAGGER = 140; // ms between cards
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Counts every target up from 0 the first time the section is on screen.
 * Returns progress per card (0..1) so the number, the bar and the entrance all share one clock.
 */
function useCountUp(count) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => Array(count).fill(0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStarted(true);
      setProgress(Array(count).fill(1));
      return;
    }

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setStarted(true);
        const t0 = performance.now();
        const tick = (now) => {
          const next = Array.from({ length: count }, (_, i) =>
            Math.min(1, Math.max(0, (now - t0 - i * STAGGER) / DURATION))
          );
          setProgress(next);
          if (next[count - 1] < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [count]);

  return [ref, progress, started];
}

export default function Numbers() {
  const [ref, progress, started] = useCountUp(NUMBERS.length);

  return (
    <section ref={ref} className="border-t border-[#1e2333]">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-5 py-10 md:grid-cols-4 md:gap-5 md:px-8 md:py-14">
        {NUMBERS.map(({ label, Icon, to }, i) => {
          const p = easeOutExpo(progress[i]);
          const value = Math.round(to * p);
          const done = progress[i] >= 1;
          return (
            <div
              key={label}
              className="group relative overflow-hidden rounded-xl border border-[#1e2333] bg-[#11141d] p-4 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60 sm:p-5 md:p-6"
              style={{
                opacity: started ? 1 : 0,
                transform: started ? "none" : "translateY(14px)",
                transition: `opacity 600ms ease ${i * STAGGER}ms, transform 600ms cubic-bezier(.2,.8,.2,1) ${i * STAGGER}ms, border-color 300ms`,
              }}
            >
              {/* bar fills with the count (driven every frame, so no CSS transition) */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] origin-left bg-[var(--accent)]"
                style={{ transform: `scaleX(${p})` }}
              />

              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110 md:h-10 md:w-10">
                <Icon size={18} />
              </div>

              {/* screen readers and search engines always get the real number */}
              <dt className="sr-only">{label}</dt>
              <dd className="sr-only">{to.toLocaleString("en-IN")}+</dd>

              <dd
                aria-hidden="true"
                className="relative mt-4 font-mono text-[1.9rem] leading-none font-semibold tracking-tight text-[#f8fafc] tabular-nums sm:text-4xl md:text-[2.75rem]"
              >
                {value.toLocaleString("en-IN")}
                <span
                  className="inline-block text-[var(--accent)] transition-transform duration-300"
                  style={{ transform: done ? "scale(1)" : "scale(0.6)" }}
                >
                  +
                </span>
              </dd>
              <dd aria-hidden="true" className="relative mt-2 text-[13px] text-[#94a3b8] sm:text-sm">
                {label}
              </dd>
            </div>
          );
        })}
      </dl>
      <noscript>
        <style>{`section dl > div{opacity:1!important;transform:none!important}`}</style>
      </noscript>
    </section>
  );
}
