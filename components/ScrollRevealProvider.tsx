"use client";

import { useScrollReveal } from "@/lib/hooks/useScrollReveal";

/**
 * Registers scroll reveal observers for elements marked with data-reveal.
 */
export function ScrollRevealProvider() {
  useScrollReveal();
  return null;
}
