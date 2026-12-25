import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-brown text-cream">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 md:pt-20">
        <div className="footer-top">
          <p className="footer-statement font-lovelace">
            Lorem ipsum,
            <br />
            <span>let’s talk<span className="footer-statement-dot" aria-hidden="true" /></span>
          </p>
          <a className="footer-back-to-top" href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>

        <nav className="footer-links" aria-label="Social and contact links">
          <a
            className="footer-link footer-icon-link"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" />
            </svg>
          </a>
          <a
            className="footer-link footer-icon-link"
            href="https://www.whatsapp.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L5 19l.8-3.8A7.5 7.5 0 1 1 20 11.5Z" />
              <path d="M9.3 8.5c.3-.5.8-.5 1.1-.1l1 1.5c.2.3.2.6-.1.9l-.6.7a5.7 5.7 0 0 0 1.9 1.9l.7-.6c.3-.3.6-.3.9-.1l1.5 1c.4.3.4.8-.1 1.1-.7.4-1.6.6-2.5.3-2.4-.8-4.3-2.7-5.1-5.1-.3-.9-.1-1.8.3-2.5Z" />
            </svg>
          </a>
          <a
            className="footer-link footer-icon-link"
            href="mailto:hello@masoa.co"
            aria-label="Email"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3.5" y="5.5" width="17" height="13" rx="1" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
        </nav>

        <a
          className="footer-wordmark"
          href="#top"
          aria-label="studioMASOA, back to top"
        >
          <Image
            src="/images/logo-monogram-transparent.png"
            alt=""
            width={503}
            height={538}
            sizes="(max-width: 767px) 100vw, 24rem"
            className="footer-logo"
          />
        </a>
      </div>
    </footer>
  );
}
