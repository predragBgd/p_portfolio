"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection() {
  const { lang, setLang, t } = useLanguage();

  return (
    <header id="home" className="relative w-full">
      <div className="grid min-h-[85vh] grid-cols-1 lg:grid-cols-2">
        {/* Top on Mobile / Left on Desktop: Hero Image */}
        <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-full w-full overflow-hidden bg-neutral-900">
          <img
            src="/images/hero.webp"
            alt="Developer screen with clean code"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/20" />
        </div>

        {/* Bottom on Mobile / Right on Desktop: Warm Cream Welcome Block */}
        <div className="flex flex-col justify-center bg-[#F1E2D7] px-6 py-12 text-neutral-800 sm:px-14 lg:px-20 lg:pt-28">
          {/* Mobile Language Switcher (Directly below Hero Image) */}
          <div className="mb-8 flex items-center justify-end gap-2 text-xs font-semibold uppercase tracking-[0.2em] md:hidden">
            <button
              onClick={() => setLang("en")}
              className={`cursor-pointer py-1 transition-colors ${
                lang === "en"
                  ? "text-[#E9724C] border-b-2 border-[#E9724C]"
                  : "text-neutral-600"
              }`}
            >
              EN
            </button>
            <span className="text-neutral-400">/</span>
            <button
              onClick={() => setLang("sr")}
              className={`cursor-pointer py-1 transition-colors ${
                lang === "sr"
                  ? "text-[#E9724C] border-b-2 border-[#E9724C]"
                  : "text-neutral-600"
              }`}
            >
              SR
            </button>
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
            {t.hero.badge}
          </span>
          <h1 className="mt-4 text-3xl font-light leading-tight text-neutral-900 sm:text-5xl">
            {t.hero.greeting}{" "}
            <strong className="font-bold text-neutral-950">
              {t.hero.name}
            </strong>{" "}
            {t.hero.roleSuffix}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-neutral-600">
            {t.hero.descriptionPrefix}{" "}
            <strong className="text-neutral-800">{t.hero.webTech}</strong>
            {t.hero.descriptionMid}{" "}
            <strong className="text-neutral-800">{t.hero.mobileTech}</strong>
            {t.hero.descriptionMid2}{" "}
            <strong className="text-neutral-800">{t.hero.qaTech}</strong>{" "}
            {t.hero.descriptionSuffix}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full border-2 border-neutral-900 bg-neutral-900 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-neutral-900 transition"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-neutral-900 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:bg-neutral-900 hover:text-white transition"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
