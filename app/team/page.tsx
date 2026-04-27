import type { Metadata } from "next";
import { TeamDirectory } from "@/components/TeamDirectory";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the Lumière artists specializing in hair, nails, skin and bridal beauty."
};

export default function TeamPage() {
  return (
    <>
      <section className="bg-cream px-5 pb-10 pt-36 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold">Our Team</p>
        <h1 className="mt-5 font-heading text-7xl font-light md:text-9xl">Meet the Artists</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-warm-gray">
          Passionate. Skilled. Dedicated to your beauty.
        </p>
      </section>
      <TeamDirectory />
      <section className="bg-off-white px-5 py-20 md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Stylist Social</p>
          <h2 className="mt-4 font-heading text-5xl font-light">Latest work, artist by artist</h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-warm-gray">
            Instagram Basic Display API or embeds can populate each expanded artist profile with three recent posts.
          </p>
        </div>
      </section>
    </>
  );
}
