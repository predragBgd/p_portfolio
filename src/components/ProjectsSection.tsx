"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

type FilterType = "all" | "web" | "mobile" | "qa";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const { t } = useLanguage();

  const filteredProjects = t.projects.items.filter((project) => {
    if (filter === "all") return true;
    return project.category.includes(filter);
  });

  return (
    <section
      id="projects"
      className="bg-[#FAF7F5] px-8 py-20 sm:px-14 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9724C]">
              {t.projects.eyebrow}
            </span>
            <h2 className="mt-2 text-3xl font-light text-neutral-900 sm:text-4xl">
              {t.projects.titleLight}{" "}
              <strong className="font-bold">{t.projects.titleBold}</strong>
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: t.projects.tabs.all },
                { id: "web", label: t.projects.tabs.web },
                { id: "mobile", label: t.projects.tabs.mobile },
                { id: "qa", label: t.projects.tabs.qa },
              ] as { id: FilterType; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  filter === tab.id
                    ? "bg-[#161616] text-white"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between bg-white p-8 shadow-sm border border-neutral-200/80 hover:shadow-md transition"
            >
              <div>
                <div
                  className="mb-5 h-1.5 w-16"
                  style={{ backgroundColor: project.accentColor }}
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E9724C]">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-neutral-900">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#F1E2D7] px-2.5 py-1 text-xs font-medium text-neutral-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-6 border-t border-neutral-100 pt-4 text-xs font-bold uppercase tracking-wider">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-neutral-900 hover:text-[#E9724C] transition"
                >
                  {t.projects.githubLabel}
                </a>
                {project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#E9724C] hover:underline"
                  >
                    {t.projects.liveLabel}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
