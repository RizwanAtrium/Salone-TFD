"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds the revealed class to elements with data-reveal once they enter the viewport.
 */
export function useScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    const observed = new WeakSet<Element>();

    const registerNodes = () => {
      const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");

      nodes.forEach((node) => {
        if (observed.has(node) || node.classList.contains("revealed")) {
          return;
        }

        observed.add(node);
        observer.observe(node);
      });
    };

    const frame = window.requestAnimationFrame(registerNodes);
    const mutationObserver = new MutationObserver(() => registerNodes());

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      window.cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, [pathname]);
}
