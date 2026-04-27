"use client";

import { cn } from "@/lib/utils/cn";
import { useEntryGate } from "@/lib/hooks/useEntryGate";

/**
 * Full-screen route entry animation with two panels opening from the center.
 */
export function EntryGate() {
  const { isVisible, isOpen } = useEntryGate();

  if (!isVisible) {
    return null;
  }

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[9999] overflow-hidden">
      <div
        className={cn(
          "fixed inset-y-0 left-0 right-1/2 bg-matte-black transition-transform duration-[1200ms] ease-[cubic-bezier(0.76,0,0.24,1)]",
          isOpen && "-translate-x-full"
        )}
      />
      <div
        className={cn(
          "fixed inset-y-0 left-1/2 right-0 bg-rose-gold transition-transform duration-[1200ms] ease-[cubic-bezier(0.76,0,0.24,1)]",
          isOpen && "translate-x-full"
        )}
      />
      <div
        className={cn(
          "fixed inset-0 z-[10000] flex flex-col items-center justify-center text-cream transition-opacity duration-500",
          isOpen && "opacity-0"
        )}
      >
        <p className="font-heading text-5xl font-light tracking-[0.28em] md:text-7xl">LUMIÈRE</p>
        <p className="mt-4 text-xs uppercase tracking-[0.5em] text-cream/75">Luxury Redefined</p>
      </div>
    </div>
  );
}
