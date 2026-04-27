import Link from "next/link";
import { Camera, Heart, Mail, MapPin, Phone } from "lucide-react";
import { extraLinks, navLinks, serviceTabs, site } from "@/lib/siteData";

const socialLinks = [
  { Icon: Camera, label: "Instagram" },
  { Icon: Heart, label: "Community" },
  { Icon: Mail, label: "Email" }
];

/**
 * Global footer with brand, quick links, services, contact and newsletter signup.
 */
export function Footer() {
  const services = serviceTabs.map((tab) => tab.name);

  return (
    <footer className="bg-matte-black text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.1fr]">
        <div>
          <p className="font-heading text-4xl font-light tracking-[0.18em] text-cream">LUMIÈRE</p>
          <p className="mt-4 max-w-xs text-sm leading-7 text-cream/65">
            Luxury salon experiences for hair, skin, nails and bridal beauty.
          </p>
          <div className="mt-7 flex gap-3">
            {socialLinks.map(({ Icon, label }) => (
              <a
                key={label}
                href="https://instagram.com/lumiere_beauty"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream transition-colors hover:border-rose-gold hover:text-rose-gold"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cream">Quick Links</p>
          <div className="mt-5 flex flex-col gap-3">
            {[...navLinks, ...extraLinks].map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:text-rose-gold">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cream">Services</p>
          <div className="mt-5 flex flex-col gap-3">
            {services.map((service) => (
              <Link key={service} href="/services" className="text-sm hover:text-rose-gold">
                {service}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cream">Contact</p>
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex gap-3">
              <MapPin className="mt-1 shrink-0" size={16} aria-hidden="true" />
              {site.address}
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1 shrink-0" size={16} aria-hidden="true" />
              {site.phone}
            </p>
            <p>{site.hours}</p>
          </div>
          <form className="mt-7 flex overflow-hidden border border-cream/15">
            <input
              aria-label="Email address"
              type="email"
              placeholder="Email"
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/40"
            />
            <button
              type="submit"
              className="bg-rose-gold px-4 text-xs font-bold uppercase tracking-[0.18em] text-cream"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-5 text-center text-xs text-cream/50">
        © 2025 Lumière. All rights reserved. | Privacy | Terms
      </div>
    </footer>
  );
}
