import Link from "next/link";
import { CalendarDays } from "lucide-react";

/**
 * Persistent floating booking call to action shown on every page.
 */
export function FloatingBookButton() {
  return (
    <Link
      href="/booking"
      className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-rose-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.22em] text-cream shadow-xl transition-all hover:scale-105 hover:bg-rose-gold-dark active:scale-95 md:bottom-8 md:left-auto md:right-8 md:translate-x-0 max-md:body-menu-open:hidden"
    >
      <CalendarDays size={16} aria-hidden="true" />
      Book Now
    </Link>
  );
}
