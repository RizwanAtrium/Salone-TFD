"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { stylists } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

const questions = [
  { q: "What's your hair type?", options: ["Straight", "Wavy", "Curly", "Coily"] },
  { q: "What's your goal?", options: ["Color", "Cut & Style", "Treatment", "Bridal"] },
  {
    q: "Your preferred vibe?",
    options: ["Classic & Timeless", "Bold & Edgy", "Natural & Effortless", "Trendy"]
  }
];

/**
 * Multi-step stylist matching quiz with animated progress and results.
 */
export function StylistQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const done = step >= questions.length;

  const matches = useMemo(() => {
    const goal = answers[1];
    if (goal === "Bridal") {
      return stylists.filter((stylist) => stylist.specialties.includes("Bridal")).slice(0, 3);
    }
    if (goal === "Treatment") {
      return stylists.filter((stylist) => stylist.specialties.includes("Skin")).slice(0, 3);
    }
    if (goal === "Color") {
      return stylists.filter((stylist) => stylist.specialties.includes("Color")).slice(0, 3);
    }
    return stylists.slice(0, 3);
  }, [answers]);

  function choose(option: string) {
    setAnswers((current) => [...current.slice(0, step), option]);
    setStep((current) => current + 1);
  }

  return (
    <section className="bg-off-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-gold">Stylist Match</p>
          <h2 className="mt-4 font-heading text-5xl font-light md:text-7xl">Find Your Perfect Stylist</h2>
        </div>

        <div className="mt-12 bg-white p-6 shadow-sm md:p-10">
          <div className="h-1 bg-rose-gold/15">
            <div
              className="h-full bg-rose-gold transition-all duration-500"
              style={{ width: `${(Math.min(step, questions.length) / questions.length) * 100}%` }}
            />
          </div>

          {!done ? (
            <div className="mt-10">
              <p className="font-heading text-4xl font-light">{questions[step].q}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {questions[step].options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => choose(option)}
                    className={cn(
                      "border border-rose-gold/15 p-5 text-left transition-all hover:border-rose-gold hover:bg-cream"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-10">
              <p className="font-heading text-4xl font-light">Your Matches</p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                {matches.map((stylist) => (
                  <div key={stylist.id} className="border border-rose-gold/10 bg-cream p-5">
                    <p className="font-heading text-2xl">{stylist.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-rose-gold">
                      {stylist.title}
                    </p>
                    <Link
                      href={`/booking?stylist=${stylist.id}`}
                      className="mt-6 inline-block bg-rose-gold px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-cream"
                    >
                      Book with {stylist.name.split(" ")[0]}
                    </Link>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers([]);
                  setStep(0);
                }}
                className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-rose-gold"
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
