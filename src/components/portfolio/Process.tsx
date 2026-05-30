import { SectionLabel } from "./SectionLabel";

const steps = [
  {
    n: "01",
    title: "Audit & Research",
    body: "Before anything is planned, I review the account, audience, competitors, and the brand's 90-day goals.",
  },
  {
    n: "02",
    title: "Calendar & Copy",
    body: "A 30-day plan mapping every post format, topic, and caption, submitted for approval before publishing.",
  },
  {
    n: "03",
    title: "Publishing & Community",
    body: "Posts go live on schedule. DMs and comments get daily attention in the brand's voice.",
  },
  {
    n: "04",
    title: "Report & Optimise",
    body: "Month-end report on reach, top posts, and growth, feeding directly into the next 30-day cycle.",
  },
];

const tools = [
  "Hootsuite", "Buffer", "Notion", "Canva", "Meta Insights",
  "Google Analytics", "Meta Ads", "Google Ads", "Slack", "Calendly",
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-forest py-24 text-cream md:py-32">
      <div className="absolute inset-0 bg-grain opacity-30" />
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-ember/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-cream/60">
          <span className="font-serif text-ember">05</span>
          <span className="h-px w-10 bg-cream/30" />
          <span>How I Work</span>
        </div>

        <h2 className="mt-4 max-w-3xl text-balance font-serif text-4xl leading-[1.05] md:text-5xl lg:text-6xl">
          A four-step rhythm that keeps brands{" "}
          <span className="italic text-ember-soft">consistent and accountable</span>.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-cream/10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="bg-forest p-7 transition-colors hover:bg-forest-soft">
              <p className="font-serif text-4xl text-ember">{s.n}</p>
              <h3 className="mt-4 font-serif text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">{s.body}</p>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-20 max-w-3xl text-center font-serif text-2xl italic leading-relaxed md:text-3xl">
          "I don't post for the sake of posting. Every piece of content has a job to do for the brand."
        </blockquote>

        <div className="mt-16 border-t border-cream/15 pt-10">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-cream/60">
            Tools I use daily
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {tools.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cream/20 px-4 py-1.5 text-sm text-cream/90"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
