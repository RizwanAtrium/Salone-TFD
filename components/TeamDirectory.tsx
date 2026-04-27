"use client";

import { useMemo, useState } from "react";
import { StylistCard } from "@/components/StylistCard";
import { stylists } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

const filters = ["All", "Hair", "Nails", "Skin", "Bridal"];

/**
 * Filterable stylist directory for the team page.
 */
export function TeamDirectory() {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (filter === "All") {
      return stylists;
    }

    return stylists.filter((stylist) => stylist.specialties.includes(filter));
  }, [filter]);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="flex gap-6 overflow-x-auto border-b border-rose-gold/15">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "relative shrink-0 pb-4 text-xs font-bold uppercase tracking-[0.24em]",
              filter === item
                ? "text-matte-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-rose-gold"
                : "text-warm-gray"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((stylist) => (
          <StylistCard
            key={stylist.id}
            stylist={stylist}
            expanded={expanded === stylist.id}
            onToggle={() => setExpanded((current) => (current === stylist.id ? null : stylist.id))}
          />
        ))}
      </div>
    </section>
  );
}
