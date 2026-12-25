import { content } from "@/lib/content";

export function Intro() {
  return (
    <section
      id="intro"
      className="bg-sage"
      aria-labelledby="intro-heading"
    >
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-24 sm:px-8 md:grid-cols-[0.7fr_1.3fr] md:py-36">
        <p className="font-accent text-sm uppercase tracking-[0.08em]">
          Studio note
          <span className="ml-3 inline-block h-2 w-2 rounded-full bg-brown" aria-hidden="true" />
        </p>
        <div>
          <h2 id="intro-heading" className="h2-editorial font-lovelace text-[clamp(3.25rem,8vw,7.5rem)]">
            A short introduction.
          </h2>
          <p className="mt-10 max-w-xl text-lg leading-8 md:ml-[24%]">
            {content.intro}
          </p>
        </div>
      </div>
    </section>
  );
}
