"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const navLinks = [
    { href: "#home", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#experience", label: t.nav.experience },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`hidden md:block fixed top-0 left-0 right-0 z-50 py-5 transition-colors duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="flex w-full items-center justify-end gap-8 px-10">
        <ul className="flex gap-8 text-xs font-semibold uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-1 text-neutral-900 transition-colors duration-200 hover:text-[#E9724C] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#E9724C] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 border-l border-neutral-900/20 pl-8 text-xs font-semibold uppercase tracking-[0.2em]">
          <button
            onClick={() => setLang("en")}
            className={`cursor-pointer py-1 transition-colors duration-200 ${
              lang === "en"
                ? "text-[#E9724C] border-b-2 border-[#E9724C]"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            EN
          </button>
          <span className="text-neutral-400">/</span>
          <button
            onClick={() => setLang("sr")}
            className={`cursor-pointer py-1 transition-colors duration-200 ${
              lang === "sr"
                ? "text-[#E9724C] border-b-2 border-[#E9724C]"
                : "text-neutral-600 hover:text-neutral-900"
            }`}
          >
            SR
          </button>
        </div>
      </div>
    </nav>
  );
}
