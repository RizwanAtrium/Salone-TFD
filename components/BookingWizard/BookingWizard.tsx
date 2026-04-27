"use client";

import { format } from "date-fns";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import { Check, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { bookingServices, bookingSteps, stylists } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

type Details = {
  name: string;
  email: string;
  phone: string;
  notes: string;
  newClient: boolean;
};

const times = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];
const sparkleSeeds = Array.from({ length: 18 }, (_, index) => ({
  id: `sparkle-${index}`,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 19) % 100}%`
}));

/**
 * Five-step booking flow with cart, stylist selection, date/time and confirmation.
 */
export function BookingWizard() {
  const searchParams = useSearchParams();
  const preferredStylist = searchParams.get("stylist");
  const [step, setStep] = useState(0);
  const [selectedServices, setSelectedServices] = useState<typeof bookingServices>([]);
  const [stylist, setStylist] = useState(preferredStylist || "no-preference");
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [details, setDetails] = useState<Details>({
    name: "",
    email: "",
    phone: "",
    notes: "",
    newClient: true
  });
  const [confirmed, setConfirmed] = useState(false);

  const total = selectedServices.reduce((sum, service) => sum + service.price, 0);
  const deposit = Math.round(total * 0.25);

  const canContinue = useMemo(() => {
    if (step === 0) return selectedServices.length > 0;
    if (step === 1) return Boolean(stylist);
    if (step === 2) return Boolean(date && time);
    if (step === 3) return Boolean(details.name && details.email && details.phone);
    return true;
  }, [date, details.email, details.name, details.phone, selectedServices.length, step, stylist, time]);

  function toggleService(service: (typeof bookingServices)[number]) {
    setSelectedServices((current) =>
      current.some((item) => item.name === service.name)
        ? current.filter((item) => item.name !== service.name)
        : [...current, service]
    );
  }

  if (confirmed) {
    return (
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-5 py-28">
        {sparkleSeeds.map((sparkle) => (
          <span
            key={sparkle.id}
            className="absolute h-2 w-2 animate-float rounded-full bg-rose-gold/40"
            style={{ left: sparkle.left, top: sparkle.top }}
          />
        ))}
        <div className="relative max-w-xl bg-white p-8 text-center shadow-glow">
          <Sparkles className="mx-auto text-rose-gold" size={42} aria-hidden="true" />
          <h1 className="mt-6 font-heading text-6xl font-light">Booking Confirmed</h1>
          <p className="mt-4 text-sm leading-7 text-warm-gray">
            A confirmation email is ready for {details.email}. Your deposit due today is ${deposit}.
          </p>
          <div className="mt-8 border border-rose-gold/10 bg-cream p-5 text-left text-sm">
            <p>{selectedServices.map((service) => service.name).join(", ")}</p>
            <p className="mt-2">{date ? format(date, "MMMM d, yyyy") : ""} at {time}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-28 md:px-8">
      <div className="mb-10 overflow-x-auto">
        <div className="flex min-w-[720px] items-center">
          {bookingSteps.map((item, index) => {
            const Icon = item.icon;
            const completed = index < step;
            const active = index === step;

            return (
              <div key={item.name} className="flex flex-1 items-center">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border text-sm transition-colors",
                    completed || active
                      ? "border-rose-gold bg-rose-gold text-cream"
                      : "border-rose-gold/20 bg-white text-warm-gray"
                  )}
                >
                  {completed ? <Check size={17} aria-hidden="true" /> : <Icon size={17} aria-hidden="true" />}
                </div>
                <span className="ml-3 text-xs font-bold uppercase tracking-[0.2em]">{item.name}</span>
                {index < bookingSteps.length - 1 && (
                  <div className={cn("mx-4 h-px flex-1", completed ? "bg-rose-gold" : "bg-rose-gold/20")} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="min-h-[520px] bg-white p-6 shadow-sm md:p-10">
          <div key={step} className="animate-fade-up">
            {step === 0 && (
              <div>
                <h1 className="font-heading text-5xl font-light">Select Service</h1>
                <input
                  aria-label="Search services"
                  placeholder="Search services"
                  className="mt-6 w-full border border-rose-gold/15 bg-cream px-4 py-4"
                />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {bookingServices.map((service) => {
                    const selected = selectedServices.some((item) => item.name === service.name);
                    return (
                      <button
                        key={service.name}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={cn(
                          "border p-5 text-left transition-colors",
                          selected ? "border-rose-gold bg-cream" : "border-rose-gold/10"
                        )}
                      >
                        <p className="font-heading text-2xl">{service.name}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-rose-gold">
                          {service.category} · {service.duration}
                        </p>
                        <p className="mt-3 font-bold">${service.price}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h1 className="font-heading text-5xl font-light">Choose Stylist</h1>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setStylist("no-preference")}
                    className={cn(
                      "border p-5 text-left",
                      stylist === "no-preference" ? "border-rose-gold bg-cream" : "border-rose-gold/10"
                    )}
                  >
                    <p className="font-heading text-2xl">No Preference</p>
                    <p className="mt-2 text-sm text-warm-gray">Match me with the best available artist.</p>
                  </button>
                  {stylists.slice(0, 5).map((artist) => (
                    <button
                      key={artist.id}
                      type="button"
                      onClick={() => setStylist(artist.id)}
                      className={cn(
                        "border p-5 text-left",
                        stylist === artist.id ? "border-rose-gold bg-cream" : "border-rose-gold/10"
                      )}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-heading text-2xl">{artist.name}</p>
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-rose-gold">
                        {artist.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h1 className="font-heading text-5xl font-light">Pick Date & Time</h1>
                <div className="mt-8 grid gap-8 xl:grid-cols-[22rem_minmax(0,1fr)] xl:items-start">
                  <div className="w-full max-w-[22rem] overflow-hidden bg-cream p-4 sm:p-5">
                    <DayPicker
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      disabled={{ before: new Date() }}
                      showOutsideDays={false}
                      className="w-full"
                      classNames={{
                        months: "w-full",
                        month: "w-full",
                        caption: "relative mb-4 flex items-center justify-center px-10",
                        caption_label: "font-body text-[2rem] font-semibold text-matte-black",
                        nav: "absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-between",
                        nav_button:
                          "flex h-9 w-9 items-center justify-center border border-rose-gold/15 bg-white text-matte-black transition-colors hover:border-rose-gold hover:text-rose-gold",
                        nav_button_previous: "absolute left-0",
                        nav_button_next: "absolute right-0",
                        table: "w-full border-collapse table-fixed",
                        head_row: "",
                        head_cell:
                          "h-10 text-center text-sm font-normal uppercase tracking-[0.12em] text-warm-gray",
                        row: "",
                        cell: "h-12 p-0 text-center align-middle",
                        day: "mx-auto flex h-11 w-11 items-center justify-center rounded-full text-xl text-matte-black transition-colors hover:bg-rose-gold/10",
                        day_selected: "bg-rose-gold text-cream hover:bg-rose-gold",
                        day_today: "border border-rose-gold/25 text-rose-gold",
                        day_disabled: "text-warm-gray/35",
                        day_hidden: "invisible"
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">
                      Available Times
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {times.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={cn(
                            "border px-4 py-4 text-sm",
                            time === slot ? "border-rose-gold bg-rose-gold text-cream" : "border-rose-gold/15"
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h1 className="font-heading text-5xl font-light">Your Details</h1>
                <div className="mt-8 grid gap-4">
                  {[
                    ["name", "Name"],
                    ["email", "Email"],
                    ["phone", "Phone"]
                  ].map(([field, label]) => (
                    <input
                      key={field}
                      aria-label={label}
                      value={details[field as keyof Details] as string}
                      onChange={(event) =>
                        setDetails((current) => ({ ...current, [field]: event.target.value }))
                      }
                      className="border border-rose-gold/15 bg-cream px-4 py-4"
                      placeholder={label}
                    />
                  ))}
                  <textarea
                    aria-label="Special notes"
                    value={details.notes}
                    onChange={(event) => setDetails((current) => ({ ...current, notes: event.target.value }))}
                    className="min-h-32 border border-rose-gold/15 bg-cream px-4 py-4"
                    placeholder="Special notes"
                  />
                  <label className="flex items-center gap-3 text-sm text-warm-gray">
                    <input
                      type="checkbox"
                      checked={details.newClient}
                      onChange={(event) =>
                        setDetails((current) => ({ ...current, newClient: event.target.checked }))
                      }
                      className="h-4 w-4 accent-rose-gold"
                    />
                    New client
                  </label>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h1 className="font-heading text-5xl font-light">Confirm & Pay</h1>
                <div className="mt-8 border border-rose-gold/10 bg-cream p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">Order Summary</p>
                  <div className="mt-5 space-y-3">
                    {selectedServices.map((service) => (
                      <div key={service.name} className="flex justify-between">
                        <span>{service.name}</span>
                        <span>${service.price}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-rose-gold/10 pt-5">
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span>${total}</span>
                    </div>
                    <div className="mt-2 flex justify-between text-rose-gold">
                      <span>Deposit due today</span>
                      <span>${deposit}</span>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm text-warm-gray">Stripe Elements can be connected with the configured publishable key.</p>
              </div>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 border border-rose-gold/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] disabled:opacity-40"
            >
              <ChevronLeft size={15} aria-hidden="true" />
              Back
            </button>
            <button
              type="button"
              onClick={() => (step === 4 ? setConfirmed(true) : setStep((current) => current + 1))}
              disabled={!canContinue}
              className="flex items-center gap-2 bg-rose-gold px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-cream disabled:opacity-40"
            >
              {step === 4 ? "Confirm Booking" : "Next"}
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        <aside className="h-fit border border-rose-gold/10 bg-white p-6 lg:sticky lg:top-28">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">Cart</p>
          <div className="mt-5 space-y-4">
            {selectedServices.length === 0 && <p className="text-sm text-warm-gray">No services selected.</p>}
            {selectedServices.map((service) => (
              <div key={service.name} className="border-b border-rose-gold/10 pb-4">
                <div className="flex justify-between gap-4">
                  <p className="font-bold">{service.name}</p>
                  <p>${service.price}</p>
                </div>
                <p className="mt-1 text-xs text-warm-gray">{service.duration}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
