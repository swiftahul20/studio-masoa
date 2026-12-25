"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const menuLinks = [
  { label: "Intro", href: "#intro" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Enquire", href: "#enquiry" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !overlayRef.current) return;

      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  };

  return (
    <>
      <header className="floating-header">
        <nav
          className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8"
          aria-label="Primary navigation"
        >
          <a
            className="header-logo-link"
            href="#top"
            aria-label="studioMASOA, back to top"
          >
            <Image
              src="/images/logo-name-transparent.png"
              alt=""
              width={540}
              height={254}
              className="header-logo"
            />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-pill"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            onClick={() => setIsOpen(true)}
          >
            <span>Menu</span>
            <span className="menu-pill-dot" aria-hidden="true" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen ? (
          <m.div
            ref={overlayRef}
            id="site-menu"
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
          >
            <div className="menu-overlay-bar">
              <a
                className="header-logo-link"
                href="#top"
                aria-label="studioMASOA, back to top"
                onClick={() => closeMenu()}
              >
                <Image
                  src="/images/logo-name-transparent.png"
                  alt=""
                  width={540}
                  height={254}
                  className="menu-overlay-logo"
                />
              </a>
              <button
                type="button"
                className="menu-pill menu-pill-cream"
                onClick={() => closeMenu(true)}
                aria-label="Close menu"
              >
                <span>Close</span>
                <span className="menu-pill-dot" aria-hidden="true" />
              </button>
            </div>

            <div className="menu-overlay-content">
              <nav className="menu-links" aria-label="Menu links">
                {menuLinks.map((link, index) => (
                  <a
                    key={link.href}
                    ref={index === 0 ? firstLinkRef : undefined}
                    className="menu-link"
                    href={link.href}
                    onClick={() => closeMenu()}
                  >
                    <span className="menu-link-dot" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              <figure className="menu-preview">
                <Image
                  src="/images/hero-coast.jpg"
                  alt=""
                  width={1200}
                  height={900}
                  sizes="(max-width: 767px) 40vw, 28vw"
                />
              </figure>
            </div>

            <div className="menu-overlay-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                IG
              </a>
              <span aria-hidden="true">·</span>
              <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
