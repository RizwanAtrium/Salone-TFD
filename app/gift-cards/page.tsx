import type { Metadata } from "next";
import { GiftCardBuilder } from "@/components/GiftCardBuilder";

export const metadata: Metadata = {
  title: "Gift Cards",
  description: "Design and purchase a Lumière digital gift card with live preview."
};

export default function GiftCardsPage() {
  return (
    <>
      <section className="bg-cream px-5 pb-8 pt-36 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold">Gift Cards</p>
        <h1 className="mt-5 font-heading text-7xl font-light md:text-9xl">Give the Gift of Beauty</h1>
      </section>
      <GiftCardBuilder />
    </>
  );
}
