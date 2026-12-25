"use client";

import { content } from "@/lib/content";
import { TexturedImage } from "@/components/TexturedImage";
import { m, useReducedMotion } from "framer-motion";

export function Work() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      className="bg-brown text-cream"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 md:py-28">
        <div className="mb-10 grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <p className="font-accent text-sm uppercase tracking-[0.08em]">
            02 / Selected work
          </p>
          <h2
            id="work-heading"
            className="h2-editorial font-lovelace text-5xl md:text-7xl"
          >
            A selection
          </h2>
        </div>

        <div className="work-grid">
          {content.work.map((project, index) => (
            <article
              key={project.name}
              className={`work-item work-item-${project.size}`}
            >
              <m.figure
                className="work-image"
                whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                whileTap={reduceMotion ? undefined : { scale: 1.015 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
              >
                <TexturedImage
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="work-photo"
                />
                <figcaption className="stock-photo-note">
                  Stock photo / concept only
                </figcaption>
              </m.figure>
              <h3 className="mt-4 font-lovelace text-3xl">{project.name}</h3>
              <p className="mt-1 font-accent text-sm uppercase tracking-[0.08em]">
                Sample work / 0{index + 1}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
