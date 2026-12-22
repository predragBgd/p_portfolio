"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    // Zameni svojim ključem sa web3forms.com
    formData.append("access_key", "TVOJ_WEB3FORMS_ACCESS_KEY");

    try {
      const response = await fetch("https://web3forms.com", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section id="contact" className="grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1 (6/12): Terracotta Contact Form */}
        <div className="lg:col-span-6 bg-[#E9724C] px-6 py-12 text-white sm:px-14 lg:px-16 lg:py-20 flex flex-col justify-center">
          <h2 className="text-3xl font-light sm:text-4xl">
            {t.contact.ctaLight}{" "}
            <strong className="font-bold">{t.contact.ctaBold}</strong>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-orange-50">
            {t.contact.ctaDesc}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 max-w-md">
            <div>
              <input
                type="text"
                name="name"
                required
                placeholder={t.contact.namePlaceholder}
                className="w-full border-b border-white/60 bg-transparent py-2.5 text-sm text-white placeholder-orange-100/80 focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <input
                type="email"
                name="email"
                required
                placeholder={t.contact.emailPlaceholder}
                className="w-full border-b border-white/60 bg-transparent py-2.5 text-sm text-white placeholder-orange-100/80 focus:border-white focus:outline-none"
              />
            </div>

            <div>
              <textarea
                name="message"
                rows={3}
                required
                placeholder={t.contact.messagePlaceholder}
                className="w-full border-b border-white/60 bg-transparent py-2.5 text-sm text-white placeholder-orange-100/80 focus:border-white focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full sm:w-auto cursor-pointer rounded-full bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:bg-neutral-900 hover:text-white transition disabled:opacity-60"
              >
                {status === "sending"
                  ? t.contact.sendingButton
                  : t.contact.sendButton}
              </button>
            </div>

            {status === "success" && (
              <p className="rounded bg-neutral-900/30 px-4 py-2.5 text-xs font-medium text-white">
                ✓ {t.contact.successMsg}
              </p>
            )}
            {status === "error" && (
              <p className="rounded bg-red-950/50 px-4 py-2.5 text-xs font-medium text-white">
                ✕ {t.contact.errorMsg}
              </p>
            )}
          </form>
        </div>

        {/* Column 2 (3/12): Image */}
        <div className="lg:col-span-3 relative h-56 sm:h-72 lg:h-auto lg:min-h-full overflow-hidden bg-neutral-900">
          <img
            src="/images/contact.webp"
            alt="Workspace contact"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/15" />
        </div>

        {/* Column 3 (3/12): Clean Dark Contact Info Block */}
        <div className="lg:col-span-3 bg-[#161616] px-6 py-12 text-neutral-300 sm:px-10 lg:py-20 flex flex-col justify-center">
          <h3 className="text-2xl font-light text-white">
            {t.contact.infoLight}{" "}
            <strong className="font-bold">{t.contact.infoBold}</strong>
          </h3>
          <p className="mt-1.5 text-xs text-neutral-400">
            {t.contact.infoSubtitle}
          </p>

          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                {t.contact.locationLabel}
              </span>
              <span className="font-medium text-white">Belgrade, Serbia</span>
            </li>

            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                {t.contact.phoneLabel}
              </span>
              <a
                href="tel:+381601512399"
                className="font-medium text-[#E3AE57] hover:underline"
              >
                +381 60 151 2399
              </a>
            </li>

            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                {t.contact.emailLabel}
              </span>
              <span className="font-medium text-[#E3AE57] break-all select-all">
                pecabegd@gmail.com
              </span>
            </li>

            <li className="pt-3 border-t border-neutral-800 flex flex-row lg:flex-col gap-5 lg:gap-2">
              <a
                href="https://github.com/predragBgd"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white hover:text-[#E9724C] transition"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/predrag-curdic"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white hover:text-[#E9724C] transition"
              >
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer className="bg-white py-8 text-center text-xs text-neutral-500 border-t border-neutral-200 px-4">
        <p>{t.contact.footer}</p>
      </footer>
    </>
  );
}
