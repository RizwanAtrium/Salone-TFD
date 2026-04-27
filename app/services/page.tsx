import type { Metadata } from "next";
import { AIVisualizer } from "@/components/AIVisualizer";
import { ServiceMenu } from "@/components/ServiceMenu";
import { StylistQuiz } from "@/components/StylistQuiz";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Lumière hair, nails, skin, waxing and bridal beauty services."
};

export default function ServicesPage() {
  return (
    <>
      <section className="flex min-h-[54vh] items-end bg-cream px-5 pb-16 pt-32 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold">Services</p>
          <h1 className="mt-5 font-heading text-7xl font-light italic md:text-9xl">Our Services</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-warm-gray">
            Expertly curated beauty rituals across hair, nails, skin, waxing and bridal styling.
          </p>
        </div>
      </section>
      <ServiceMenu />
      <AIVisualizer />
      <StylistQuiz />
    </>
  );
}
