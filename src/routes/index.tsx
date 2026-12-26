import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import {
  AboutPreview,
  Stats,
  FeaturedPrograms,
  TopCategories,
  WhyChoose,
  Admissions,
  Testimonials,
  Gallery,
  LatestNews,
  OurMission,
  WhoWeServe,
  ContactCTA,
} from "@/components/site/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechBridge Skills Hub — Future-ready Technology Education" },
      {
        name: "description",
        content:
          "Programs in software engineering, data science, cybersecurity, design and cloud — taught by industry practitioners.",
      },
      { property: "og:title", content: "TechBridge Skills Hub" },
      {
        property: "og:description",
        content:
          "Empowering future innovators through technology, practical skills, and industry-focused education.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <SiteLayout>
      <div className="home-page-shell">
        <div className="home-sticky-slide">
          <Hero />
        </div>
        <div aria-hidden="true" className="h-[10svh] bg-white" />
        <div className="home-sticky-slide">
          <TopCategories />
        </div>
        <div className="home-sticky-slide">
          <OurMission />
        </div>
        <div className="home-sticky-slide">
          <WhoWeServe />
        </div>
        <div className="home-sticky-slide">
          <WhyChoose />
        </div>
        <div className="home-sticky-slide">
          <FeaturedPrograms />
        </div>
        <div className="home-sticky-slide">
          <ContactCTA />
        </div>
      </div>
    </SiteLayout>
  );
}
