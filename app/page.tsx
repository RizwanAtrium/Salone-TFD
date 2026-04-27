import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import { CountUpStats } from "@/components/CountUpStats";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { galleryItems, images, signatureServices } from "@/lib/siteData";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Lumière — Luxury Salon & Beauty",
  description:
    "Experience luxury beauty redefined. Book hair, nails, skin, and bridal services at Lumière."
};

const headline = "Where Beauty Becomes Art".split(" ");
const press = ["Vogue", "Harper's Bazaar", "Allure", "Best Salon 2024", "Elle Beauty Awards"];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden bg-matte-black px-5 text-cream md:px-8">
        <Image
          src={images.hero}
          alt="Editorial salon portrait"
          fill
          priority
          className="object-cover opacity-75 scale-105"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-matte-black/70 via-matte-black/35 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl pt-20">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-rose-gold-light">
            Luxury Salon Experiences
          </p>
          <h1 className="mt-6 max-w-4xl font-heading text-6xl font-light leading-[0.95] text-balance md:text-8xl lg:text-9xl">
            {headline.map((word, index) => (
              <span
                key={word}
                className="mr-4 inline-block animate-fade-up opacity-0"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-cream/78 md:text-lg">
            Luxury salon experiences in New York, London and the GCC for hair, skin, nails and bridal beauty.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 bg-rose-gold px-7 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream transition-all hover:scale-[1.02] hover:bg-rose-gold-dark active:scale-95"
            >
              Book Your Experience
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center border border-cream/40 px-7 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream transition-all hover:scale-[1.02] hover:bg-cream hover:text-matte-black active:scale-95"
            >
              Explore Services
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="h-12 w-px bg-cream/35">
            <span className="block h-2 w-px animate-pulse-line bg-cream" />
          </span>
          <span className="h-2 w-2 rounded-full bg-rose-gold" />
        </div>
      </section>

      <section className="overflow-hidden border-y border-rose-gold/20 bg-cream py-4">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap hover:[animation-play-state:paused]">
          {[...press, ...press].map((item, index) => (
            <span key={`${item}-${index}`} className="text-xs font-bold uppercase tracking-[0.28em] text-warm-gray">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Our Signature Services</p>
          <h2 className="mt-4 font-heading text-5xl font-light md:text-7xl">Crafted rituals, expert hands</h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {signatureServices.map((service, index) => (
            <ServiceCard key={service.name} {...service} delay={index * 150} />
          ))}
        </div>
      </section>

      <section className="bg-off-white px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div className="relative aspect-[5/4] max-w-[36rem] overflow-hidden" data-reveal>
            <Image
              src={images.stylistWork}
              alt="Stylist at work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 36rem"
            />
          </div>
          <div data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Est. 2018</p>
            <h2 className="mt-4 font-heading text-5xl font-light md:text-7xl">Crafted for the Discerning</h2>
            <p className="mt-6 text-sm leading-8 text-warm-gray">
              Lumière was born from a passion for artistry and a commitment to elevating every client&apos;s natural beauty.
              Our award-winning stylists blend technique with intuition.
            </p>
            <div className="mt-9">
              <CountUpStats
                stats={[
                  { number: 12, suffix: "K+", label: "Happy Clients" },
                  { number: 48, suffix: "", label: "Expert Stylists" },
                  { number: 6, suffix: "", label: "Locations" }
                ]}
              />
            </div>
            <Link
              href="/team"
              className="mt-9 inline-flex items-center gap-2 bg-matte-black px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
            >
              Meet Our Team
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-matte-black px-5 py-24 text-cream md:px-8">
        <div className="mx-auto max-w-5xl border border-rose-gold/40 p-8 shimmer-surface animate-shimmer" data-reveal>
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-rose-gold-light">
            <Sparkles size={16} aria-hidden="true" />
            AI-Powered
          </p>
          <h2 className="mt-5 font-heading text-5xl font-light md:text-7xl">Try Before You Book</h2>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-cream/70">
            Upload your photo and preview your new hair color in seconds with our visualizer MVP.
          </p>
          <Link
            href="/services#visualizer"
            className="mt-8 inline-flex items-center gap-2 bg-rose-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
          >
            Try the Visualizer
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8">
        <div className="text-center" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Client Love</p>
          <h2 className="mt-4 font-heading text-5xl font-light md:text-7xl">Words after the glow</h2>
        </div>
        <div className="mt-12" data-reveal>
          <TestimonialCarousel />
        </div>
      </section>

      <section className="bg-off-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="font-heading text-5xl font-light">@lumiere_beauty</h2>
            <Camera className="text-rose-gold" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {galleryItems.slice(0, 6).map((item) => (
              <Link key={item.id} href="/gallery" className="group relative aspect-square overflow-hidden">
                <Image src={item.image} alt={item.tag} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 768px) 50vw, 16vw" />
                <span className="absolute inset-0 flex items-center justify-center bg-rose-gold/0 opacity-0 transition-all group-hover:bg-rose-gold/75 group-hover:opacity-100">
                  <Camera className="text-cream" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
