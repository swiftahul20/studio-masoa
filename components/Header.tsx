export function Header() {
  return (
    <header className="border-b border-brown/20">
      <nav
        className="mx-auto flex min-h-16 max-w-[1440px] items-center justify-between px-5 py-3 sm:px-8"
        aria-label="Primary navigation"
      >
        <a
          className="font-lovelace text-2xl leading-none"
          href="#top"
          aria-label="SM, back to top"
        >
          SM
        </a>
        <div className="flex items-center gap-1 sm:gap-4">
          <a className="nav-link" href="#intro">
            Intro
          </a>
          <a className="nav-link" href="#services">
            Services
          </a>
          <a className="nav-link" href="#work">
            Work
          </a>
          <a className="nav-link" href="#enquiry">
            Enquire
          </a>
        </div>
      </nav>
    </header>
  );
}
