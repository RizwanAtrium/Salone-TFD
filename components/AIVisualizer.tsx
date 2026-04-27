"use client";

import Image from "next/image";
import { ChangeEvent, useMemo, useState } from "react";
import { Upload, WandSparkles } from "lucide-react";
import { images } from "@/lib/siteData";
import { cn } from "@/lib/utils/cn";

const palettes = [
  { name: "Platinum Blonde", filter: "sepia(0.45) saturate(0.9) brightness(1.25)" },
  { name: "Warm Brunette", filter: "sepia(0.75) saturate(1.15) brightness(0.72)" },
  { name: "Cherry Red", filter: "sepia(0.7) saturate(2.2) hue-rotate(310deg)" },
  { name: "Rose Gold", filter: "sepia(0.5) saturate(1.7) hue-rotate(315deg) brightness(1.12)" },
  { name: "Balayage Honey", filter: "sepia(0.62) saturate(1.35) brightness(1.08)" },
  { name: "Jet Black", filter: "saturate(0.55) brightness(0.48) contrast(1.15)" },
  { name: "Caramel Highlights", filter: "sepia(0.8) saturate(1.2) brightness(0.98)" },
  { name: "Cool Ash", filter: "saturate(0.6) hue-rotate(180deg) brightness(1.05)" }
];

/**
 * MVP hair color preview using uploaded image object URLs and CSS filters.
 */
export function AIVisualizer() {
  const [selected, setSelected] = useState(palettes[0]);
  const [preview, setPreview] = useState<string | null>(null);

  const imageSrc = preview || images.ai;
  const steps = ["Upload your photo", "Select a color palette", "Preview your look", "Book your appointment"];

  const previewStyle = useMemo(() => ({ filter: selected.filter }), [selected]);

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  }

  return (
    <section id="visualizer" className="bg-matte-black px-5 py-24 text-cream md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div data-reveal>
          <p className="inline-flex items-center gap-2 border border-rose-gold/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-rose-gold-light">
            <WandSparkles size={16} aria-hidden="true" />
            AI-Powered
          </p>
          <h2 className="mt-6 font-heading text-5xl font-light md:text-7xl">Try Before You Book</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-cream/65">
            Upload a photo, choose your dream hair color and see a quick visual approximation before your appointment.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step} className="border border-cream/10 p-4">
                <span className="font-heading text-2xl text-rose-gold-light">0{index + 1}</span>
                <p className="mt-2 text-sm">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal className="border border-cream/10 bg-cream/5 p-4">
          <div className="relative aspect-[4/5] overflow-hidden bg-matte-black">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageSrc}
                alt="AI hair color preview"
                className="h-full w-full object-cover transition-all duration-500"
                style={previewStyle}
              />
            ) : (
              <Image
                src={imageSrc}
                alt="AI hair color preview"
                fill
                className="object-cover transition-all duration-500"
                style={previewStyle}
                sizes="(max-width: 1024px) 90vw, 560px"
              />
            )}
            <label className="absolute bottom-5 left-5 flex cursor-pointer items-center gap-2 bg-cream px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-matte-black">
              <Upload size={15} aria-hidden="true" />
              Upload
              <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
            </label>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {palettes.map((palette) => (
              <button
                key={palette.name}
                type="button"
                onClick={() => setSelected(palette)}
                className={cn(
                  "border px-3 py-3 text-left text-xs transition-all",
                  selected.name === palette.name
                    ? "border-rose-gold bg-rose-gold text-cream"
                    : "border-cream/15 text-cream/70 hover:border-rose-gold"
                )}
              >
                {palette.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
