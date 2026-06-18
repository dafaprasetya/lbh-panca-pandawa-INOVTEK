import type { ComponentType } from "react";
import { siteConfig } from "@/config/site.config";
import type { SectionKey } from "@/types";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Team from "@/components/sections/Team";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

const sectionMap: Record<SectionKey, ComponentType> = {
  hero: Hero,
  about: About,
  services: Services,
  team: Team,
  testimonials: Testimonials,
  contact: Contact,
};

export default function Home() {
  return (
    <>
      {siteConfig.sectionOrder.map((key) => {
        const Section = sectionMap[key];
        return <Section key={key} />;
      })}
    </>
  );
}
