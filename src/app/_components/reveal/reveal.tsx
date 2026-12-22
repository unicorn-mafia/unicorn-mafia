"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const COUNT_MS = 1400;

/** True once the element has scrolled into view, or is already above it. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}

/**
 * Fades its content up the first time it is seen. The hidden state lives in
 * globals.css, and only applies with JavaScript on and motion allowed.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal={seen ? "shown" : "waiting"}
      style={{ transitionDelay: `${delay}ms` }}
      className={className}
    >
      {children}
    </div>
  );
}

/** Counts up to a number such as "1,000+" the first time it is seen. */
export function CountUp({
  value,
  delay = 0,
}: {
  value: string;
  delay?: number;
}) {
  const { ref, seen } = useSeen<HTMLSpanElement>();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(value.replace(/\D/g, ""));
    const suffix = value.replace(/[\d,]/g, "");
    const show = (n: number) => {
      el.textContent = n.toLocaleString("en-GB") + suffix;
    };
    show(0);
    if (!seen) return;

    let frame = 0;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now + delay;
      const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
      show(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      show(target);
    };
  }, [ref, seen, value, delay]);

  return <span ref={ref}>{value}</span>;
}
