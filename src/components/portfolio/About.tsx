import portrait from "@/assets/olubanke-portrait.jpeg";
import { SectionLabel } from "./SectionLabel";

export function About() {
  return (
    <section id="about" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="01">About</SectionLabel>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-balance font-serif text-4xl leading-[1.05] text-foreground md:text-5xl lg:text-6xl">
              Not just a manager. A{" "}
              <span className="italic gradient-headline">strategic partner</span> for your brand.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                I handle the full cycle of brand presence online: the content plan, the
                captions, the Canva briefs, the scheduling, the DMs, the sponsored ads,
                and the monthly report that proves what is actually working.
              </p>
              <p>
                I have worked across real estate, retail, music, and product brands in
                Lagos. At{" "}
                <span className="font-medium text-foreground">NSWOODS</span> I run the
                Instagram page and weekly newsletter. For{" "}
                <span className="font-medium text-foreground">@naijalandlord</span>, a Lagos
                real estate brand, I built the entire Instagram presence from scratch:
                strategy, listings storytelling, posting rhythm, sponsored ads, and
                community.
              </p>
              <p>
                Posting is not a checklist. It is a system tied to the brand's goals.
                Every hashtag, time, caption length, and ad spend earns its place from
                data.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {[
                "Content Calendars",
                "Caption Writing",
                "Hashtag Research",
                "Instagram Growth",
                "Engagement",
                "Monthly Reports",
                "Meta Ads",
                "Newsletters",
                "Brand Voice",
                "Canva Briefs",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="overflow-hidden rounded-3xl border border-border ring-soft">
                <img
                  src={portrait}
                  alt="Portrait of Olubanke Ajao"
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-5 rounded-2xl border border-border bg-card p-5">
                <p className="font-serif text-xl text-foreground">Olubanke Ajao</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  B.Sc. Aquaculture & Fisheries Mgmt · Federal University of Agriculture, Abeokuta · 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
