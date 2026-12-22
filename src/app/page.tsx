"use client";

import React from "react";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import AboutAndSkills from "@/components/AboutAndSkills";
import ExperienceSection from "@/components/ExperienceSection";
import BreakSection from "@/components/BreakSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

function PortfolioContent() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen w-full overflow-x-hidden font-sans">
      <NavBar />
      <HeroSection />
      <AboutAndSkills />
      <ExperienceSection />

      <BreakSection
        quotePrefix={t.breaks.first.quotePrefix}
        highlight={t.breaks.first.highlight}
        quoteSuffix={t.breaks.first.quoteSuffix}
        subtitle={t.breaks.first.subtitle}
        imageUrl="/images/break1.webp"
      />

      <ProjectsSection />

      <BreakSection
        quotePrefix={t.breaks.second.quotePrefix}
        highlight={t.breaks.second.highlight}
        quoteSuffix={t.breaks.second.quoteSuffix}
        subtitle={t.breaks.second.subtitle}
        imageUrl="/images/break2.webp"
      />

      <ContactSection />
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <PortfolioContent />
    </LanguageProvider>
  );
}
