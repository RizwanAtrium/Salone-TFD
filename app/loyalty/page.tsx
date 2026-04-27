import type { Metadata } from "next";
import { Gift, Repeat2, Star } from "lucide-react";
import { rewardTiers } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Lumière Rewards",
  description: "Join Lumière Rewards and earn points toward salon services, products and VIP benefits."
};

export default function LoyaltyPage() {
  return (
    <>
      <section className="bg-cream px-5 pb-12 pt-36 text-center md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-rose-gold">Rewards</p>
        <h1 className="mt-5 font-heading text-7xl font-light md:text-9xl">Lumière Rewards</h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-warm-gray">Beauty that gives back.</p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 md:px-8 lg:grid-cols-3">
        {rewardTiers.map((tier) => (
          <div key={tier.name} data-reveal className="group h-80 [perspective:1000px]">
            <div className="relative h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              <div
                className="absolute inset-0 flex flex-col justify-between p-8 [backface-visibility:hidden]"
                style={{ backgroundColor: tier.color }}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-matte-black/65">Tier</p>
                  <h2 className="mt-4 font-heading text-6xl font-light">{tier.name}</h2>
                </div>
                <p className="text-lg">{tier.threshold}</p>
              </div>
              <div className="absolute inset-0 bg-matte-black p-8 text-cream [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <h3 className="font-heading text-4xl font-light">{tier.name} Benefits</h3>
                <ul className="mt-8 space-y-4">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-sm text-cream/75">
                      <Star size={15} className="mt-0.5 shrink-0 text-rose-gold" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-off-white px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="bg-white p-8">
            <Gift className="text-rose-gold" size={32} aria-hidden="true" />
            <h2 className="mt-5 font-heading text-5xl font-light">Earn</h2>
            <div className="mt-6 space-y-4 text-sm text-warm-gray">
              {["1 pt per $1 spent", "5 pts for reviews", "10 pts for referrals", "Bonus pts on your birthday"].map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="bg-white p-8">
            <Repeat2 className="text-rose-gold" size={32} aria-hidden="true" />
            <h2 className="mt-5 font-heading text-5xl font-light">Redeem</h2>
            <div className="mt-6 space-y-4 text-sm text-warm-gray">
              {["100 pts = $5 off", "Redeem at checkout or in-salon"].map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8">
        <form className="mx-auto max-w-2xl border border-rose-gold/40 bg-white p-8 shadow-glow">
          <p className="text-center text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Join Free</p>
          <h2 className="mt-4 text-center font-heading text-5xl font-light">Start earning today</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {["First name", "Last name", "Email", "Phone", "Birthday month"].map((field) => (
              <input
                key={field}
                aria-label={field}
                placeholder={field}
                className="border border-rose-gold/15 bg-cream px-4 py-4"
              />
            ))}
          </div>
          <button
            type="submit"
            className="mt-6 w-full bg-rose-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
          >
            Join Free
          </button>
        </form>
      </section>
    </>
  );
}
