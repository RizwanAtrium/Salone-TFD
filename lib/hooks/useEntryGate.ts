"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Manages the entry gate timing and records route opens without suppressing refresh playback.
 */
export function useEntryGate() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    setIsOpen(false);
    sessionStorage.setItem(`lumiere-gate:${pathname}`, String(Date.now()));

    const openTimer = window.setTimeout(() => setIsOpen(true), 800);
    const removeTimer = window.setTimeout(() => setIsVisible(false), 2200);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(removeTimer);
    };
  }, [pathname]);

  return { isVisible, isOpen };
}
