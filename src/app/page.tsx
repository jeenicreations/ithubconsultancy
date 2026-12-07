import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveGlassCarousel } from "@/components/InteractiveGlassCarousel";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { StatsSection } from "@/components/StatsSection";
import { CtaSection } from "@/components/CtaSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InteractiveGlassCarousel />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
