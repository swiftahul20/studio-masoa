export function Footer() {
  return (
    <footer className="bg-cream">
      <div className="mx-auto flex min-h-32 max-w-[1440px] flex-col justify-between gap-8 px-5 py-8 sm:px-8 md:flex-row md:items-end">
        <a className="font-lovelace text-5xl" href="#top" aria-label="SM, back to top">
          SM
        </a>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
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
        </div>
      </div>
    </footer>
  );
}
