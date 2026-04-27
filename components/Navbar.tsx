"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarDays, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { extraLinks, navLinks, site } from "@/lib/siteData";

/**
 * Sticky responsive navigation with scroll frost and mobile overlay.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-40 transition-all duration-300",
        scrolled ? "bg-cream/90 shadow-sm backdrop-blur-md" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="font-heading text-3xl font-light tracking-[0.18em] text-matte-black"
          aria-label={`${site.name} home`}
        >
          LUMIÈRE
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="luxury-link text-xs font-bold uppercase tracking-[0.2em] text-matte-black"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/booking"
            className="flex items-center gap-2 bg-rose-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-cream transition-all hover:scale-[1.02] hover:bg-rose-gold-dark active:scale-95"
          >
            <CalendarDays size={15} aria-hidden="true" />
            Book Now
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 items-center justify-center border border-rose-gold/30 text-matte-black lg:hidden"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-matte-black/45 transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-screen w-[86vw] max-w-sm bg-cream px-8 py-7 shadow-2xl transition-transform duration-500 lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-heading text-3xl tracking-[0.18em]">LUMIÈRE</span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center border border-rose-gold/30"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-12 flex flex-col gap-6">
          {[...navLinks, ...extraLinks].map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-3xl font-light text-matte-black transition-colors hover:text-rose-gold"
              style={{ transitionDelay: `${index * 45}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/booking"
          className="mt-12 flex items-center justify-center gap-2 bg-rose-gold px-5 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
        >
          <CalendarDays size={16} aria-hidden="true" />
          Book Now
        </Link>
      </aside>
    </header>
  );
}
