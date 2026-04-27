"use client";

import { useState } from "react";
import { CreditCard, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const amountOptions = ["$50", "$100", "$150", "$200", "$250", "Custom"];
const themes = [
  { label: "Classic Cream", value: "classic", className: "gift-theme-classic text-matte-black" },
  { label: "Rose Gold", value: "rose", className: "gift-theme-rose text-cream" },
  { label: "Matte Black", value: "black", className: "gift-theme-black text-cream" },
  { label: "Floral", value: "floral", className: "gift-theme-floral text-matte-black" }
];

/**
 * Live digital gift card designer with amount, theme and recipient fields.
 */
export function GiftCardBuilder() {
  const [amount, setAmount] = useState("$150");
  const [customAmount, setCustomAmount] = useState("");
  const [theme, setTheme] = useState(themes[0]);
  const [recipient, setRecipient] = useState("Recipient");
  const [sender, setSender] = useState("Sender");
  const [message, setMessage] = useState("A little luxury, just for you.");

  const displayAmount = amount === "Custom" ? `$${customAmount || "0"}` : amount;

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div className="order-2 lg:order-1">
        <div className="grid gap-4 sm:grid-cols-3">
          {amountOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setAmount(option)}
              className={cn(
                "border px-4 py-4 text-sm font-bold transition-colors",
                amount === option ? "border-rose-gold bg-rose-gold text-cream" : "border-rose-gold/15 bg-white"
              )}
            >
              {option}
            </button>
          ))}
        </div>

        {amount === "Custom" && (
          <input
            aria-label="Custom amount"
            type="number"
            min="25"
            value={customAmount}
            onChange={(event) => setCustomAmount(event.target.value)}
            placeholder="Custom amount"
            className="mt-4 w-full border border-rose-gold/15 bg-white px-4 py-4"
          />
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {themes.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setTheme(item)}
              className={cn(
                "border px-4 py-4 text-left text-sm",
                theme.value === item.value ? "border-rose-gold" : "border-rose-gold/15"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4">
          <input
            aria-label="Recipient name"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
            className="border border-rose-gold/15 bg-white px-4 py-4"
            placeholder="Recipient name"
          />
          <input
            aria-label="Recipient email"
            type="email"
            className="border border-rose-gold/15 bg-white px-4 py-4"
            placeholder="Recipient email"
          />
          <input
            aria-label="Sender name"
            value={sender}
            onChange={(event) => setSender(event.target.value)}
            className="border border-rose-gold/15 bg-white px-4 py-4"
            placeholder="Sender name"
          />
          <input
            aria-label="Delivery date"
            type="date"
            className="border border-rose-gold/15 bg-white px-4 py-4"
          />
          <textarea
            aria-label="Personal message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="min-h-32 border border-rose-gold/15 bg-white px-4 py-4"
            placeholder="Personal message"
          />
        </div>
        <button
          type="button"
          className="mt-6 flex w-full items-center justify-center gap-2 bg-rose-gold px-6 py-4 text-xs font-bold uppercase tracking-[0.22em] text-cream"
        >
          <CreditCard size={16} aria-hidden="true" />
          Purchase
        </button>
      </div>

      <div className="order-1 lg:order-2 lg:sticky lg:top-28">
        <div className={cn("animate-float overflow-hidden p-8 shadow-glow", theme.className)}>
          <div className="border border-current/25 p-8">
            <div className="flex items-center justify-between">
              <p className="font-heading text-4xl tracking-[0.14em]">LUMIÈRE</p>
              <Sparkles size={25} aria-hidden="true" />
            </div>
            <p className="mt-16 text-xs uppercase tracking-[0.28em] opacity-70">Gift Card</p>
            <p className="mt-4 font-heading text-7xl font-light">{displayAmount}</p>
            <p className="mt-10 text-sm uppercase tracking-[0.2em] opacity-70">For {recipient || "Recipient"}</p>
            <p className="mt-4 min-h-16 max-w-md font-heading text-3xl font-light italic leading-snug">
              {message || "A little luxury, just for you."}
            </p>
            <p className="mt-10 text-sm uppercase tracking-[0.2em] opacity-70">From {sender || "Sender"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
