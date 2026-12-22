import React from "react";

interface BreakSectionProps {
  quotePrefix: string;
  highlight: string;
  quoteSuffix: string;
  subtitle: string;
  imageUrl?: string;
}

export default function BreakSection({
  quotePrefix,
  highlight,
  quoteSuffix,
  subtitle,
  imageUrl = "",
}: BreakSectionProps) {
  return (
    <section className="relative flex min-h-[340px] items-center justify-center bg-neutral-950 px-6 py-20 text-center text-white overflow-hidden">
      <img
        src={imageUrl}
        alt={subtitle}
        className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/50 to-neutral-950/85" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <span className="inline-block text-3xl text-[#E3AE57] font-serif">
          &ldquo;
        </span>
        <h2 className="mt-2 text-2xl font-light leading-relaxed text-white sm:text-4xl">
          {quotePrefix}{" "}
          <strong className="font-bold text-[#E3AE57]">{highlight}</strong>{" "}
          {quoteSuffix}
        </h2>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-300">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

