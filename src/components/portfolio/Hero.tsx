export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-36 md:pt-44"
    >
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-32 h-[28rem] w-[28rem] rounded-full bg-ember/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-52 h-[28rem] w-[28rem] rounded-full bg-forest/10 blur-3xl" />
      <div className="absolute inset-0 bg-grain opacity-50" />

      <div className="relative mx-auto max-w-5xl px-6 pb-28 text-center md:pb-40">
        <span className="fade-up inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-cream">
          Social Media Strategist & Manager
        </span>

        <h1 className="fade-up mt-8 text-balance font-serif text-5xl font-normal leading-[1.02] text-foreground md:text-7xl lg:text-[92px]">
          I help brands grow through{" "}
          <span className="italic gradient-headline">strategic social media</span>
        </h1>

        <p className="fade-up mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          From content strategy to community engagement, I build social presences
          that connect with real people and drive measurable results.
        </p>

        <div className="fade-up mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-forest-soft hover:shadow-lg"
          >
            Work With Me
            <span aria-hidden>✉</span>
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-7 py-3.5 text-sm font-medium text-foreground transition-all hover:border-foreground/30"
          >
            See My Work
          </a>
        </div>

        {/* Stats row */}
        <div className="mx-auto mt-20 flex max-w-2xl flex-wrap items-start justify-center gap-x-16 gap-y-8">
          {[
            { v: "3+", l: "Brands Managed" },
            { v: "3x", l: "Avg. Engagement Growth" },
            { v: "100%", l: "Client Retention" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-serif text-4xl text-ember md:text-5xl">{s.v}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {s.l}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center text-muted-foreground/60" aria-hidden>
          <span className="text-2xl">↓</span>
        </div>
      </div>
    </section>
  );
}
