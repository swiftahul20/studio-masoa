"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { content } from "@/lib/content";

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="bg-cream"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-8 border-b border-brown/20 pb-8 md:grid-cols-[0.7fr_1.3fr]">
          <p className="font-accent text-sm uppercase tracking-[0.08em]">
            01 / Services
          </p>
          <h2 id="services-heading" className="h2-editorial font-lovelace text-5xl md:text-7xl">
            What we do
          </h2>
        </div>
        <div>
          {content.services.map((service, index) => {
            const isOpen = openIndex === index;
            const panelId = `service-panel-${index}`;

            return (
              <div key={service.name} className="border-b border-brown/20">
                <button
                  type="button"
                  className="service-row"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-accent text-sm">0{index + 1}</span>
                  <span className="font-lovelace text-[clamp(2.25rem,5vw,4.5rem)]">
                    {service.name}
                  </span>
                  <span className="service-indicator" aria-hidden="true">
                    {isOpen ? "Close" : "Open"}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduceMotion ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-xl pb-6 pl-12 text-lg leading-8 md:pl-20">
                        {service.detail}
                      </p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
