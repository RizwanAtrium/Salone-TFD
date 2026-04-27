import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Send } from "lucide-react";
import { bridalPackages, galleryItems, images } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Bridal Packages",
  description: "Complete Lumière bridal beauty packages for wedding hair, makeup, nails and skin prep."
};

export default function BridalPage() {
  return (
    <>
      <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-matte-black px-5 pt-20 text-cream md:px-8">
        <Image src={images.bridal} alt="Luxury bridal beauty" fill priority className="object-cover opacity-72" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/70 to-matte-black/10" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold-light">Bridal</p>
          <h1 className="mt-5 max-w-4xl font-heading text-7xl font-light leading-none md:text-9xl">
            Your Most Beautiful Day
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-8 text-cream/75">
            Complete bridal beauty packages crafted with love, calm and camera-ready precision.
          </p>
          <Link
            href="#inquiry"
            className="mt-8 inline-block bg-rose-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
          >
            Send Inquiry
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Packages</p>
          <h2 className="mt-4 font-heading text-5xl font-light md:text-7xl">Choose your ritual</h2>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {bridalPackages.map((item) => (
            <article
              key={item.name}
              data-reveal
              className={`relative border bg-white p-8 shadow-sm ${
                item.badge ? "border-rose-gold lg:-translate-y-4" : "border-rose-gold/10"
              }`}
            >
              {item.badge && (
                <span className="absolute right-6 top-6 bg-rose-gold px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-cream">
                  {item.badge}
                </span>
              )}
              <h3 className="font-heading text-4xl font-light">{item.name}</h3>
              <p className="mt-4 text-2xl text-rose-gold">{item.price}</p>
              <ul className="mt-8 space-y-4">
                {item.includes.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm text-warm-gray">
                    <Check className="mt-0.5 shrink-0 text-rose-gold" size={16} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-16 hidden overflow-hidden border border-rose-gold/10 bg-white lg:block">
          <div className="grid grid-cols-4 border-b border-rose-gold/10 text-sm font-bold">
            <div className="p-4">Feature</div>
            {bridalPackages.map((item) => (
              <div key={item.name} className="p-4">{item.name}</div>
            ))}
          </div>
          {["Trial Session", "Touch-up Kit", "Airbrush Option", "Skin Prep Facial", "On-site Touch-up"].map((feature) => (
            <div key={feature} className="grid grid-cols-4 border-b border-rose-gold/10 text-sm">
              <div className="p-4 text-warm-gray">{feature}</div>
              {bridalPackages.map((item) => (
                <div key={item.name} className="p-4 text-rose-gold">
                  {item.includes.some((include) => include.includes(feature)) ? "Included" : "Add-on"}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-off-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-5xl font-light">Real weddings</h2>
          <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-3">
            {galleryItems.filter((item) => item.tag === "Bridal").map((item) => (
              <div key={item.id} className="relative h-96 w-72 shrink-0 snap-start overflow-hidden">
                <Image src={item.image} alt="Wedding gallery" fill className="object-cover" sizes="288px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 lg:grid-cols-2">
        <form className="grid gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Inquiry</p>
          <h2 className="font-heading text-5xl font-light">Tell us about the day</h2>
          {["Name", "Email", "Phone", "Wedding date", "Venue", "Bridal party size"].map((field) => (
            <input
              key={field}
              aria-label={field}
              placeholder={field}
              className="border border-rose-gold/15 bg-white px-4 py-4"
            />
          ))}
          <select aria-label="Package interest" className="border border-rose-gold/15 bg-white px-4 py-4">
            <option>Package interest</option>
            {bridalPackages.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
          <textarea
            aria-label="Message"
            placeholder="Message"
            className="min-h-32 border border-rose-gold/15 bg-white px-4 py-4"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-rose-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
          >
            <Send size={16} aria-hidden="true" />
            Send Inquiry
          </button>
        </form>
        <div className="relative min-h-[620px] overflow-hidden">
          <Image src={images.bridal} alt="Bridal consultation" fill className="object-cover" sizes="(max-width: 1024px) 90vw, 50vw" />
        </div>
      </section>
    </>
  );
}
