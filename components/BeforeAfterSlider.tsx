"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

type BeforeAfterSliderProps = {
  before: string;
  after: string;
};

/**
 * Draggable before-and-after comparison slider for service transformations.
 */
export function BeforeAfterSlider({ before, after }: BeforeAfterSliderProps) {
  const [value, setValue] = useState(50);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-matte-black">
      <Image src={before} alt="Before service" fill className="object-cover" sizes="(max-width: 768px) 90vw, 420px" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <Image src={after} alt="After service" fill className="object-cover" sizes="(max-width: 768px) 90vw, 420px" />
      </div>
      <div className="absolute inset-y-0 w-px bg-cream" style={{ left: `${value}%` }} />
      <input
        aria-label="Before and after slider"
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => setValue(Number(event.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
      <div
        className="pointer-events-none absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream bg-rose-gold text-xs font-bold text-cream"
        style={{ left: `${value}%` }}
      >
        <MoveHorizontal size={18} aria-hidden="true" />
      </div>
    </div>
  );
}
