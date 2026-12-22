"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <>
      {/* Row 4: 2 Columns (Image Left | Experience Right - Terracotta Block) */}
      <section id="experience" className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Image */}
        <div className="relative min-h-[340px] lg:min-h-full overflow-hidden bg-neutral-900">
          <img
            src="/images/experience.webp"
            alt="Developer laptop and coding setup"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/20" />
        </div>

        {/* Right Experience Content */}
        <div className="flex flex-col justify-center bg-[#E9724C] px-8 py-16 text-white sm:px-14 lg:px-20 lg:py-20">
          <h2 className="text-3xl font-light sm:text-4xl">
            {t.experience.expTitleLight}{" "}
            <strong className="font-bold">{t.experience.expTitleBold}</strong>
          </h2>
          <p className="mt-2 text-sm text-orange-100">
            {t.experience.expSubtitle}
          </p>

          <div className="mt-8 space-y-8">
            {t.experience.jobs.map((job) => (
              <div
                key={job.role}
                className="relative pl-6 border-l-2 border-white/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{job.role}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider bg-neutral-900/30 px-2.5 py-0.5 text-orange-50">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-orange-100">
                  {job.company}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-orange-50">
                  {job.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Row 5: 2 Columns Reversed (Education Left - Gold Block | Image Right) */}
      <section id="education" className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Education Content */}
        <div className="order-2 lg:order-1 flex flex-col justify-center bg-[#E3AE57] px-8 py-16 text-white sm:px-14 lg:px-20 lg:py-20">
          <h2 className="text-3xl font-light sm:text-4xl">
            {t.experience.eduTitleLight}{" "}
            <strong className="font-bold">{t.experience.eduTitleBold}</strong>
          </h2>
          <p className="mt-2 text-sm text-amber-50">
            {t.experience.eduSubtitle}
          </p>

          <div className="mt-8 space-y-8">
            {t.experience.schools.map((school) => (
              <div
                key={school.program}
                className="relative pl-6 border-l-2 border-white/40"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">
                    {school.program}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wider bg-neutral-900/25 px-2.5 py-0.5 text-amber-50">
                    {school.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-amber-100">
                  {school.institution}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-amber-50">
                  {school.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="order-1 lg:order-2 relative min-h-[340px] lg:min-h-full overflow-hidden bg-neutral-900">
          <img
            src="/images/education.webp"
            alt="Software engineering code monitor"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/20" />
        </div>
      </section>
    </>
  );
}
