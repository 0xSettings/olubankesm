import naijaCase from "@/assets/naijalandlord-case.png";
import onuhCase from "@/assets/onuh-case.png";
import { SectionLabel } from "./SectionLabel";

const brands = [
  {
    name: "@Naijalandlord + Kasnoi",
    tag: "Real Estate · Lagos, Nigeria",
    image: naijaCase,
    alt: "@Naijalandlord and Kasnoi real estate Instagram brand pages managed by Olubanke",
    summary:
      "A Nigeria (Lagos) real estate company showcasing properties, land deals, and investor education. I run the full Instagram presence, from content pillars to community.",
    challenge:
      "The page had inconsistent posting, weak property storytelling, and low qualified inquiries. Listings looked like classifieds, not a brand.",
    approach: [
      "Built a 30-day content calendar split across listings, market education, and client wins.",
      "Rewrote the bio, set up highlights for Available, Sold, and Investor FAQs.",
      "Launched sponsored Meta Ads on top-performing listings with location-targeted audiences.",
      "Set up daily DM and comment workflow for inbound buyer inquiries.",
    ],
    results: [
      "Consistent 5x weekly posting with zero gaps for 6+ months.",
      "Qualified inbound DMs grew steadily, with multiple closed property tours.",
      "Sponsored ads brought new follower segments outside the existing audience.",
      "Monthly performance reports now drive every next 30 day cycle.",
    ],
    metrics: [
      { v: "5x/wk", l: "Posting cadence" },
      { v: "Meta Ads", l: "Sponsored campaigns" },
      { v: "Monthly", l: "Performance report" },
    ],
    chips: ["Real Estate", "Content Strategy", "Sponsored Ads", "Community Mgmt"],
    href: "https://instagram.com/naijalandlord",
    cta: "View Live Account",
  },
  {
    name: "@onuh_is_coming",
    tag: "Recording Artist · Instagram + TikTok",
    image: onuhCase,
    alt: "@onuh_is_coming artist page on Instagram managed by Olubanke",
    summary:
      "A brand artist signed under a record label. I manage Instagram and TikTok end to end, from release rollouts to fan community and short form video planning.",
    challenge:
      "A new artist account with limited reach, no posting rhythm, and no clear plan to convert views into streams or fan follows.",
    approach: [
      "Built a release rollout plan covering teaser, drop day, and post release sustain content.",
      "Planned a weekly mix of behind the scenes Reels, lifestyle posts, and TikTok performance clips.",
      "Set up a fanlink in bio funnel pointing to the latest single across DSPs.",
      "Ran sponsored ads on top performing Reels and TikToks to push reach beyond organic.",
      "Tracked metrics weekly: reach, saves, profile visits, and link clicks.",
    ],
    results: [
      "Crossed 2.5K Instagram followers with steady week on week growth.",
      "TikTok and Reels became the top discovery channels for new fans.",
      "Sponsored ads consistently lowered cost per profile visit on every release cycle.",
      "Bio link clicks to streaming platforms became a tracked, repeatable funnel.",
    ],
    metrics: [
      { v: "2.5K+", l: "IG followers" },
      { v: "IG + TT", l: "Cross platform" },
      { v: "Sponsored", l: "Release ads" },
    ],
    chips: ["Release Strategy", "Reels & TikTok", "Sponsored Ads", "Fan Community"],
    href: "https://instagram.com/onuh_is_coming",
    cta: "View Instagram",
    secondaryHref: "https://www.tiktok.com/@onuh_is_coming",
    secondaryCta: "View TikTok",
  },
  {
    name: "NSWOODS",
    tag: "Wood & Agro Outsourcing · Belgium + Lagos",
    summary:
      "A Belgium (Europe) and Lagos based outsourcing business for wood and agro products and logistics. I run the Instagram page and weekly newsletter, plus monthly performance reporting to the owner.",
    challenge:
      "A B2B brand with strong product but a quiet social presence. Posting was irregular and there was no system to communicate with wholesale clients between deals.",
    approach: [
      "Built a monthly Instagram calendar split across product, logistics behind the scenes, and brand education.",
      "Wrote and shipped a weekly newsletter for stakeholders and wholesale clients.",
      "Scheduled 4 to 5 posts per week on Hootsuite for zero gaps in posting.",
      "Ran sponsored ads on key product posts to put NSWOODS in front of new buyer audiences.",
      "Pulled monthly Meta Insights reports and presented findings directly to the business owner.",
    ],
    results: [
      "Consistent posting rhythm replaced months of silent stretches.",
      "Weekly newsletter became a direct channel to wholesale clients.",
      "Sponsored campaigns expanded reach to new buyer segments outside the existing audience.",
      "Owner now makes content and product decisions from monthly performance data, not guesses.",
    ],
    metrics: [
      { v: "4 to 5/wk", l: "Posting cadence" },
      { v: "Weekly", l: "Newsletter" },
      { v: "Monthly", l: "Owner report" },
    ],
    chips: ["Calendar Planning", "Newsletter", "Sponsored Ads", "Reporting"],
  },
  {
    name: "Bolly Tokky Global Enterprise",
    tag: "Retail Brand · Lekki, Lagos",
    summary:
      "A Lekki based retail brand. I managed Instagram and Facebook end to end, from planning and captions to scheduling, publishing, and reporting.",
    challenge:
      "Two active platforms with no shared plan, no clear content pillars, and promotional posts that lived and died in 24 hours with nothing tracked after.",
    approach: [
      "Built one shared content pillar system covering promo, education, and community posts across both platforms.",
      "Ran promotional campaigns tied to launches and key shopping dates with pre, during, and post phase content.",
      "Launched sponsored ads on Instagram and Facebook for launches and seasonal pushes.",
      "Tracked metrics across both platforms: reach, engagement, link clicks, and follower growth.",
      "Produced fortnightly performance reports shared with management.",
    ],
    results: [
      "Promo posts were no longer one off bursts but part of a tracked campaign.",
      "Sponsored campaigns gave management a clear cost per result on launches.",
      "Fortnightly reports made marketing decisions data led, not opinion led.",
      "Cross platform consistency strengthened brand recognition for repeat buyers.",
    ],
    metrics: [
      { v: "IG + FB", l: "Cross platform" },
      { v: "Sponsored", l: "Launch ads" },
      { v: "Fortnightly", l: "Mgmt report" },
    ],
    chips: ["Content Pillars", "Campaigns", "Sponsored Ads", "Reporting"],
  },
];

export function Work() {
  return (
    <section id="work" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="03">Brands I've Built</SectionLabel>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-3xl text-balance font-serif text-4xl leading-[1.05] text-foreground md:text-5xl lg:text-6xl">
            Selected work,{" "}
            <span className="italic gradient-headline">measurable results</span>.
          </h2>
          <p className="max-w-md text-base text-muted-foreground">
            A look at the brands I run today and the ones I built before. For each:
            the challenge, the approach, and what changed.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {brands.map((b) => (
            <article
              key={b.name}
              className="overflow-hidden rounded-3xl border border-border bg-card ring-soft"
            >
              <div className={b.image ? "grid lg:grid-cols-12" : ""}>
                {b.image && (
                  <div className="relative lg:col-span-5">
                    <img
                      src={b.image}
                      alt={b.alt}
                      className="h-full max-h-[640px] w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-[11px] uppercase tracking-widest text-foreground backdrop-blur">
                      Case Study
                    </span>
                  </div>
                )}

                <div className={`p-8 md:p-12 ${b.image ? "lg:col-span-7" : ""}`}>
                  <p className="text-xs uppercase tracking-[0.25em] text-ember">
                    {b.tag}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
                    {b.name}
                  </h3>

                  <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                    {b.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border py-5">
                    {b.metrics.map((m) => (
                      <div key={m.l}>
                        <p className="font-serif text-2xl text-ember md:text-3xl">
                          {m.v}
                        </p>
                        <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                          {m.l}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 grid gap-6 md:grid-cols-3">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ember">
                        Challenge
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                        {b.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ember">
                        Approach
                      </p>
                      <ul className="mt-3 space-y-2">
                        {b.approach.map((a) => (
                          <li key={a} className="flex gap-2 text-sm text-foreground/80">
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ember" />
                            <span className="leading-relaxed">{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-ember">
                        Results
                      </p>
                      <ul className="mt-3 space-y-2">
                        {b.results.map((r) => (
                          <li key={r} className="flex gap-2 text-sm text-foreground/80">
                            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-forest" />
                            <span className="leading-relaxed">{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {b.chips.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-cream-deep px-3 py-1 text-xs text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {(b.href || b.secondaryHref) && (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {b.href && (
                        <a
                          href={b.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-forest-soft"
                        >
                          {b.cta}
                          <span aria-hidden>↗</span>
                        </a>
                      )}
                      {b.secondaryHref && (
                        <a
                          href={b.secondaryHref}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-foreground/30"
                        >
                          {b.secondaryCta}
                          <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
