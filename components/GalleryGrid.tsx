"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import { galleryItems } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

const filters = ["All", "Hair Color", "Haircut", "Nails", "Skin", "Bridal", "Extensions"];

/**
 * Filterable masonry gallery with lightbox and incremental loading.
 */
export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [count, setCount] = useState(12);
  const [active, setActive] = useState<number | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((item) => item.tag === filter)),
    [filter]
  );
  const visible = filtered.slice(0, count);
  const activeItem = active === null ? null : filtered[active];

  useEffect(() => {
    setCount(12);
    setActive(null);
  }, [filter]);

  useEffect(() => {
    if (!sentinelRef.current) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCount((current) => Math.min(current + 6, filtered.length));
      }
    });

    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [filtered.length]);

  function move(direction: number) {
    setActive((current) => {
      if (current === null) {
        return current;
      }

      return (current + direction + filtered.length) % filtered.length;
    });
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="mb-10 flex gap-5 overflow-x-auto border-b border-rose-gold/15">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "relative shrink-0 pb-4 text-xs font-bold uppercase tracking-[0.22em]",
              filter === item
                ? "text-matte-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-rose-gold"
                : "text-warm-gray"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-white text-left"
          >
            <div
              className={cn(
                "relative w-full",
                item.height === "tall" ? "h-96" : item.height === "medium" ? "h-72" : "h-56"
              )}
            >
              <Image
                src={item.image}
                alt={`${item.tag} by ${item.stylist}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-rose-gold/0 p-4 text-cream opacity-0 transition-all duration-300 group-hover:bg-rose-gold/80 group-hover:opacity-100">
                <Heart size={20} aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em]">{item.tag}</p>
                <p className="text-sm">{item.stylist}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div ref={sentinelRef} className="h-8" />

      {activeItem && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-matte-black/85 p-5">
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActive(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-cream/20 text-cream"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => move(-1)}
            className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-cream/20 text-cream"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <div className="grid w-full max-w-5xl overflow-hidden bg-cream md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative min-h-[58vh]">
              <Image src={activeItem.image} alt={activeItem.tag} fill className="object-cover" sizes="80vw" />
            </div>
            <div className="p-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-rose-gold">
                {activeItem.tag}
              </p>
              <h3 className="mt-4 font-heading text-5xl font-light">Transformation</h3>
              <p className="mt-5 text-sm leading-7 text-warm-gray">
                Styled by {activeItem.stylist}. Save this look and bring it to your next consultation.
              </p>
              <Link
                href="/booking"
                className="mt-8 inline-block bg-rose-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-cream"
              >
                Book This Look
              </Link>
            </div>
          </div>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => move(1)}
            className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-cream/20 text-cream"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
