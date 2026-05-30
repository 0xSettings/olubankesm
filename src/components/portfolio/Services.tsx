import { SectionLabel } from "./SectionLabel";

const services = [
  {
    title: "Content Planning & Scheduling",
    body: "30-day editorial calendars per brand, with format, purpose, and timing decided before the month starts.",
    items: ["Monthly calendar", "Reel / carousel / static planning", "Buffer & Hootsuite scheduling", "Approval workflow"],
  },
  {
    title: "Caption Writing & Brand Voice",
    body: "Captions that match tone, carry a clear CTA, and hold attention in the feed. Plus weekly newsletters.",
    items: ["Product & promo captions", "Newsletter copy", "Tone & voice guides", "Hashtag groups"],
  },
  {
    title: "Analytics & Monthly Reports",
    body: "Meta Insights and Google Analytics turned into a clear story of what grew, what flopped, and what's next.",
    items: ["Reach & engagement", "Follower growth", "Top post analysis", "Strategy for next cycle"],
  },
  {
    title: "Community Management",
    body: "Daily DMs and comments answered in the brand's voice, keeping the account human and present.",
    items: ["Daily monitoring", "Response templates", "Sentiment tracking", "Issue flagging"],
  },
  {
    title: "Paid Social Campaigns",
    body: "Meta Ads for launches, awareness, and direct sales, targeted, monitored daily, reported on after.",
    items: ["Campaign setup", "Audience targeting", "Ad copy & briefs", "Post-campaign report"],
  },
  {
    title: "Account Audit & Setup",
    body: "For new or underperforming accounts: audit, fix the bio, set pillars, build a rhythm, then post.",
    items: ["Profile audit", "Bio & highlights", "Content pillars", "Competitor review"],
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-cream-deep py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="02">What I Do</SectionLabel>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl text-balance font-serif text-4xl leading-[1.05] text-foreground md:text-5xl lg:text-6xl">
            Services that <span className="italic gradient-headline">drive results</span>.
          </h2>
          <p className="max-w-md text-base text-muted-foreground">
            I plan, write, publish, and report. Here's how I help brands actually win on social.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <span className="font-serif text-sm text-ember">0{i + 1}</span>
                <span className="h-2 w-2 rounded-full bg-forest transition-all group-hover:scale-150 group-hover:bg-ember" />
              </div>
              <h3 className="mt-4 font-serif text-2xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              <ul className="mt-5 space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-foreground/80">
                    <span className="h-px w-4 bg-forest" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
