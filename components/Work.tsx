"use client";

import { content } from "@/lib/content";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export function Work() {
  const reduceMotion = useReducedMotion();
  const [activeProjectId, setActiveProjectId] = useState(content.work[0].id);
  const activeProject = content.work.find(
    (project) => project.id === activeProjectId,
  );

  if (!activeProject) {
    throw new Error(`Selected work item "${activeProjectId}" is missing.`);
  }

  return (
    <section
      id="work"
      className="bg-cream text-brown"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16">
        <div className="mb-10 grid gap-8 md:grid-cols-[0.7fr_1.3fr]">
          <p className="font-accent text-sm uppercase tracking-[0.08em]">
            02 / Selected work
          </p>
          <div>
            <h2
              id="work-heading"
              className="h2-editorial font-lovelace text-5xl md:text-7xl"
            >
              A selection
            </h2>
            <p className="work-section-note">
              Sample projects, shown with stock imagery.
            </p>
          </div>
        </div>

        <div className="work-desktop-layout">
          <ul className="work-index" aria-label="Selected projects">
            {content.work.map((project) => {
              const isActive = project.id === activeProject.id;

              return (
                <li key={project.id}>
                  <button
                    type="button"
                    className="work-index-button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveProjectId(project.id)}
                    onFocus={() => setActiveProjectId(project.id)}
                    onClick={() => setActiveProjectId(project.id)}
                  >
                    <span className="work-index-dot" aria-hidden="true" />
                    <span className="work-index-copy">
                      <span className="work-index-title">{project.title}</span>
                      <span className="work-index-category">
                        {project.category}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="work-preview-column">
            <div className="work-preview-sticky">
              <AnimatePresence mode="wait" initial={false}>
                <m.figure
                  key={activeProject.id}
                  className="work-preview"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24 }}
                >
                  <div className="work-preview-media">
                    <Image
                      src={activeProject.image}
                      alt={activeProject.alt}
                      fill
                      sizes="(max-width: 1023px) 40vw, 38vw"
                      className="work-preview-photo"
                    />
                  </div>
                  <figcaption className="work-preview-caption">
                    <h3 className="font-lovelace">{activeProject.title}</h3>
                    <p>{activeProject.description}</p>
                  </figcaption>
                </m.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ul className="work-mobile-track" aria-label="Selected projects">
          {content.work.map((project) => {
            const isActive = project.id === activeProject.id;

            return (
              <li className="work-mobile-item" key={project.id}>
                <button
                  type="button"
                  className="work-mobile-card"
                  aria-label={`Select ${project.title}, ${project.category}`}
                  aria-pressed={isActive}
                  onFocus={() => setActiveProjectId(project.id)}
                  onClick={() => setActiveProjectId(project.id)}
                >
                  <span className="work-mobile-media">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 75vw, 0px"
                      className="work-mobile-photo"
                    />
                  </span>
                  <span className="work-mobile-copy">
                    <span className="work-mobile-title-line">
                      <span className="work-mobile-title">{project.title}</span>
                      <span className="work-mobile-dot" aria-hidden="true" />
                    </span>
                    <span className="work-index-category">
                      {project.category}
                    </span>
                    <span className="work-mobile-description">
                      {project.description}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
