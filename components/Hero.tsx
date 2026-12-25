"use client";

import { m, useReducedMotion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1440px] grid-rows-[auto_1fr] gap-5 px-5 pb-5 pt-[calc(6rem_+_env(safe-area-inset-top))] sm:px-8 md:grid-cols-[minmax(0,0.72fr)_minmax(320px,1.28fr)] md:grid-rows-1 md:pb-5 md:pt-28"
      aria-labelledby="hero-heading"
    >
      <m.div
        className="flex flex-col justify-between gap-4 py-3 md:py-8"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
      >
        <p className="font-accent text-sm uppercase tracking-[0.08em]">
          Empowering Brands, Inspiring Growth
        </p>
        <h1 id="hero-heading" className="hero-logo-heading">
          <Image
            src="/images/logo-transparent.png"
            alt="studioMASOA"
            width={801}
            height={801}
            sizes="(max-width: 767px) 112px, 20vw"
            className="hero-logo"
          />
        </h1>
        <p className="max-w-md text-lg leading-7 md:text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </m.div>

      <figure className="hero-visual">
        <Image
          src="/images/hero-coast.jpg"
          alt="A quiet sandy shore beneath muted green coastal hills"
          width={1200}
          height={900}
          sizes="(max-width: 767px) 100vw, 60vw"
          className="hero-photo"
          fetchPriority="high"
          loading="eager"
        />
        <figcaption className="stock-photo-note">
          Stock photo / Unsplash
        </figcaption>
      </figure>
    </section>
  );
}
