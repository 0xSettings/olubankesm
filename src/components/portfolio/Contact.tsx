import { SectionLabel } from "./SectionLabel";

export function Contact() {
  return (
    <section id="contact" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="06">Work With Me</SectionLabel>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-balance font-serif text-4xl leading-[1.02] text-foreground md:text-6xl lg:text-7xl">
              Let's build your brand{" "}
              <span className="italic gradient-headline">online.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">
              Need someone to take social media off your plate, build a strategy from scratch,
              or run posting and community every month? I'm available and ready to start.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:ajaoolubanketaiwo@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all hover:bg-forest-soft"
              >
                Send an email →
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-4">
              {[
                { label: "Email", value: "ajaoolubanketaiwo@gmail.com", href: "mailto:ajaoolubanketaiwo@gmail.com" },
                { label: "Location", value: "Lagos State, Nigeria" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href?.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-forest hover:bg-cream-deep"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      {c.label}
                    </p>
                    <p className="mt-1 font-medium text-foreground">{c.value}</p>
                  </div>
                  {c.href && (
                    <span className="text-ember transition-transform group-hover:translate-x-1">↗</span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-24 max-w-6xl border-t border-border px-6 pt-8 pb-2">
        <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Olubanke Ajao · Social Media Strategist</p>
          <p className="font-serif italic">Crafted with intention in Lagos</p>
        </div>
      </footer>
    </section>
  );
}
