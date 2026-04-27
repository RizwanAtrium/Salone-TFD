"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  number: number;
  suffix: string;
  label: string;
};

/**
 * Counts salon stats up when the section enters the viewport.
 */
export function CountUpStats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [values, setValues] = useState(stats.map(() => 0));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) {
      return;
    }

    const duration = 1300;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValues(stats.map((stat) => Math.floor(stat.number * progress)));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, stats]);

  return (
    <div ref={ref} className="grid grid-cols-3 gap-4">
      {stats.map((stat, index) => (
        <div key={stat.label} className="border-l border-rose-gold/30 pl-4">
          <p className="font-heading text-4xl font-light text-rose-gold">
            {values[index]}
            {stat.suffix}
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-warm-gray">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
