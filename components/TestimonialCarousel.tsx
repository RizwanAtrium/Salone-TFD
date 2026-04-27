"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

/**
 * Auto-advancing client testimonial carousel with dot controls.
 */
export function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % testimonials.length),
      5000
    );
    return () => window.clearInterval(timer);
  }, []);

  const item = testimonials[active];

  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="relative min-h-[290px] overflow-hidden">
        <div className="animate-fade-up">
          <Image
            src={item.avatar}
            alt={item.name}
            width={76}
            height={76}
            className="mx-auto rounded-full object-cover"
          />
          <div className="mt-6 flex justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={`testimonial-star-${index}`} size={18} fill="currentColor" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-6 font-heading text-3xl font-light italic leading-snug md:text-5xl">
            “{item.quote}”
          </p>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-rose-gold">
            {item.name} · {item.service}
          </p>
        </div>
      </div>
      <div className="mt-7 flex justify-center gap-3">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.name}
            type="button"
            aria-label={`Show testimonial ${index + 1}`}
            onClick={() => setActive(index)}
            className={cn(
              "h-2.5 rounded-full transition-all",
              active === index ? "w-9 bg-rose-gold" : "w-2.5 bg-rose-gold/25"
            )}
          />
        ))}
      </div>
    </div>
  );
}
