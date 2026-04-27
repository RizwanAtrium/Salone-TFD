"use client";

import Image from "next/image";
import Link from "next/link";
import { Camera } from "lucide-react";
import { galleryItems, stylists } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

type Stylist = (typeof stylists)[number];

type StylistCardProps = {
  stylist: Stylist;
  expanded: boolean;
  onToggle: () => void;
};

/**
 * Interactive stylist profile card with hover bio and expandable portfolio.
 */
export function StylistCard({ stylist, expanded, onToggle }: StylistCardProps) {
  return (
    <article data-reveal className="overflow-hidden border border-rose-gold/10 bg-white">
      <button
        type="button"
        onClick={onToggle}
        className="group relative block w-full overflow-hidden text-left"
        aria-expanded={expanded}
      >
        <div className="relative aspect-square">
          <Image
            src={stylist.image}
            alt={stylist.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 90vw, 33vw"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-matte-black/0 p-6 text-cream opacity-0 transition-all duration-300 group-hover:bg-matte-black/55 group-hover:opacity-100">
            <p className="text-sm leading-7">{stylist.bio}</p>
            <span className="mt-4 text-xs font-bold uppercase tracking-[0.2em]">View Portfolio</span>
          </div>
        </div>
      </button>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-3xl font-light">{stylist.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-rose-gold">{stylist.title}</p>
          </div>
          <a href={`https://instagram.com/${stylist.instagram.replace("@", "")}`} aria-label={`${stylist.name} Instagram`} className="text-rose-gold">
            <Camera size={18} aria-hidden="true" />
          </a>
        </div>
        <p className="mt-4 text-sm text-warm-gray">{stylist.experience} years experience</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {stylist.specialties.map((specialty) => (
            <span key={specialty} className="bg-cream px-3 py-1 text-xs text-warm-gray">
              {specialty}
            </span>
          ))}
        </div>
        <Link
          href={`/booking?stylist=${stylist.id}`}
          className="mt-6 inline-block bg-rose-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cream"
        >
          Book with {stylist.name.split(" ")[0]}
        </Link>
      </div>

      <div className={cn("grid overflow-hidden transition-all duration-500", expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0">
          <div className="grid grid-cols-3 gap-2 border-t border-rose-gold/10 p-4">
            {galleryItems.slice(0, 6).map((item) => (
              <div key={`${stylist.id}-${item.id}`} className="relative aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${stylist.name} portfolio`}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
