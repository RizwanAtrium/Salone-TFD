"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { X } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { serviceTabs } from "@/lib/siteData";

const before =
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85";
const after =
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85";

/**
 * Tabbed service menu with an accessible before-and-after lightbox.
 */
export function ServiceMenu() {
  return (
    <Tabs.Root defaultValue={serviceTabs[0].name} className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <Tabs.List
        aria-label="Service categories"
        className="flex gap-7 overflow-x-auto border-b border-rose-gold/15"
      >
        {serviceTabs.map((tab) => (
          <Tabs.Trigger
            key={tab.name}
            value={tab.name}
            className="relative shrink-0 px-1 pb-4 text-xs font-bold uppercase tracking-[0.24em] text-warm-gray transition-colors data-[state=active]:text-matte-black data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:h-0.5 data-[state=active]:after:w-full data-[state=active]:after:bg-rose-gold"
          >
            {tab.name}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {serviceTabs.map((tab) => (
        <Tabs.Content key={tab.name} value={tab.name} className="pt-10">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {tab.services.map((service) => (
              <article
                key={service.name}
                data-reveal
                className="border border-rose-gold/10 bg-white p-7 transition-all hover:border-rose-gold/40 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-3xl font-light">{service.name}</h3>
                  <p className="shrink-0 text-sm font-bold text-rose-gold">From {service.price}</p>
                </div>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-warm-gray">{service.duration}</p>
                <p className="mt-5 text-sm leading-7 text-warm-gray">{service.description}</p>
                <Dialog.Root>
                  <Dialog.Trigger className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-rose-gold">
                    Before / After
                  </Dialog.Trigger>
                  <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-[90] bg-matte-black/70 backdrop-blur-sm" />
                    <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 bg-cream p-4 shadow-2xl">
                      <div className="mb-4 flex items-center justify-between">
                        <Dialog.Title className="font-heading text-3xl font-light">
                          {service.name}
                        </Dialog.Title>
                        <Dialog.Close
                          aria-label="Close gallery"
                          className="flex h-10 w-10 items-center justify-center border border-rose-gold/20"
                        >
                          <X size={18} aria-hidden="true" />
                        </Dialog.Close>
                      </div>
                      <BeforeAfterSlider before={before} after={after} />
                    </Dialog.Content>
                  </Dialog.Portal>
                </Dialog.Root>
              </article>
            ))}
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
