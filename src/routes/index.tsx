import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Services } from "@/components/portfolio/Services";
import { Work } from "@/components/portfolio/Work";
import { Process } from "@/components/portfolio/Process";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Olubanke Ajao · Social Media Strategist & Manager · Lagos" },
      {
        name: "description",
        content:
          "Olubanke Ajao is a Lagos-based social media strategist and manager building content systems that grow brands with purpose. Instagram management, content strategy, captions, and reporting.",
      },
      { property: "og:title", content: "Olubanke Ajao · Social Media Strategist & Manager" },
      {
        property: "og:description",
        content:
          "Lagos-based social media strategist building content systems that keep brands consistent, on-brand, and growing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Olubanke Ajao · Social Media Strategist" },
      {
        name: "twitter:description",
        content: "Content strategy, Instagram management, and reporting for ambitious brands.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <About />
      <Services />
      <Work />
      <Process />
      <Contact />
    </main>
  );
}
