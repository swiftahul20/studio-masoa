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

        <div className="footer-links" aria-label="Social and contact links">
          <a
            className="footer-link"
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            className="footer-link"
            href="https://www.whatsapp.com/"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <a className="footer-link" href="mailto:hello@masoa.co">
            Email
          </a>
        </div>

        <a
          className="footer-wordmark font-lovelace"
          href="#top"
          aria-label="SM, back to top"
        >
          <span>S</span>
          <span>M</span>
        </a>
      </div>
    </footer>
  );
}
