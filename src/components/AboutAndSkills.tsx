"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutAndSkills() {
  const { t } = useLanguage();

  return (
    <>
      {/* Second Row: 3-Column Stimulus Split (About Text | Image | Core Skills Bars) */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1 (6/12): About Me White Block */}
        <div className="lg:col-span-6 bg-white px-8 py-16 text-neutral-800 sm:px-12 lg:px-14 lg:py-20 flex flex-col justify-center">
          <h2 className="text-3xl font-light text-neutral-900 sm:text-4xl">
            {t.about.titleLight}{" "}
            <strong className="font-bold">{t.about.titleBold}</strong>
          </h2>
          <p className="mt-2 text-sm font-medium text-[#E9724C]">
            {t.about.subtitle}
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-neutral-600">
            <p>
              {t.about.p1Prefix}{" "}
              <strong className="text-neutral-900">
                {t.about.p1Highlight}
              </strong>
              .
            </p>
            <p>
              {t.about.p2Prefix}{" "}
              <strong className="text-neutral-900">
                {t.about.p2Highlight}
              </strong>
              {t.about.p2Suffix}
            </p>
            <p>{t.about.p3}</p>
          </div>
        </div>

        {/* Column 2 (3/12): Middle Developer / Workspace Image */}
        <div className="lg:col-span-3 relative min-h-[320px] lg:min-h-full overflow-hidden bg-neutral-900">
          <img
            src="/images/about.webp"
            alt="Laptop workspace with JavaScript and React code"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/15" />
        </div>

        {/* Column 3 (3/12): Gold Core Focus Areas Block */}
        <div className="lg:col-span-3 flex flex-col justify-center bg-[#E3AE57] px-8 py-16 text-white sm:px-10 lg:py-20">
          <h3 className="text-2xl font-light">
            {t.about.focusLight}{" "}
            <strong className="font-bold">{t.about.focusBold}</strong>
          </h3>
          <p className="mt-1.5 text-xs text-amber-50">
            {t.about.focusSubtitle}
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>{t.about.bar1Label}</span>
                <span>{t.about.bar1Value}</span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/30">
                <div className="h-full w-[95%] bg-neutral-900" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>{t.about.bar2Label}</span>
                <span>{t.about.bar2Value}</span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/30">
                <div className="h-full w-[88%] bg-neutral-900" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>{t.about.bar3Label}</span>
                <span>{t.about.bar3Value}</span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-white/30">
                <div className="h-full w-[92%] bg-neutral-900" />
              </div>
            </div>

            <div className="pt-4 border-t border-white/25 text-xs text-amber-50 space-y-1">
              <div>📍 {t.about.location}</div>
              <div>🗣️ {t.about.languages}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Third Row: 4-Column Metro Skills Grid */}
      <section
        id="skills"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {t.skills.map((block) => (
          <div
            key={block.title}
            className={`${block.bg} ${block.text} px-8 py-14 flex flex-col justify-between`}
          >
            <div>
              <h3 className="text-2xl font-bold">{block.title}</h3>
              <p
                className={`mt-1 text-xs uppercase tracking-wider ${block.subText}`}
              >
                {block.subtitle}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm leading-relaxed">
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
