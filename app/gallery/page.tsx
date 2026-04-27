import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse Lumière transformations across hair color, nails, skin, bridal and extensions."
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-cream px-5 pb-10 pt-36 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold">Gallery</p>
        <h1 className="mt-5 font-heading text-7xl font-light md:text-9xl">Transformations</h1>
      </section>
      <GalleryGrid />
    </>
  );
}
