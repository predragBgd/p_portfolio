"use client";

import React, { useState } from "react";
import {
  contactInfo,
  ProjectCategory,
  projectsData,
} from "@/app/data/portfolioData";

export default function ProjectsAndContact() {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const filteredProjects = projectsData.filter((project) => {
    if (filter === "all") return true;
    return project.category.includes(filter);
  });

  return (
    <>
      {/* Row 4: Featured Projects Section */}
      <section
        id="projects"
        className="bg-[#FAF7F5] px-8 py-20 sm:px-14 lg:px-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E9724C]">
                Selected Portfolio
              </span>
              <h2 className="mt-2 text-3xl font-light text-neutral-900 sm:text-4xl">
                Featured <strong className="font-bold">Projects</strong>
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Web apps, React Native mobile builds, and automated QA suites.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Projects" },
                  { id: "web", label: "Web Apps" },
                  { id: "mobile", label: "Mobile (React Native)" },
                  { id: "qa", label: "QA & Automation" },
                ] as { id: ProjectCategory; label: string }[]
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
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-900 hover:text-[#E9724C] transition"
                  >
                    GitHub Code →
                  </a>
                  {project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#E9724C] hover:underline"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Row 5: Contact Section (3-Column Stimulus Split: Terracotta CTA | Image | Dark Contact Block) */}
      <section id="contact" className="grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1 (6/12): Terracotta Red CTA */}
        <div className="lg:col-span-6 bg-[#E9724C] px-8 py-16 text-white sm:px-14 lg:px-16 lg:py-20 flex flex-col justify-center">
          <h2 className="text-3xl font-light sm:text-4xl">
            Say <strong className="font-bold">Hello..</strong>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-orange-50 sm:text-base">
            Need a Frontend or React Native developer to build your next web or
            mobile product, or a QA engineer to automate your test pipeline?
            Let&apos;s connect and discuss your project.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-block rounded-full bg-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:bg-neutral-900 hover:text-white transition"
            >
              Send an Email →
            </a>
          </div>
        </div>

        {/* Column 2 (3/12): Workspace / Mobile & Web Dev Image */}
        <div className="lg:col-span-3 relative min-h-[300px] lg:min-h-full overflow-hidden bg-neutral-900">
          <img
            src="https://unsplash.com"
            alt="Clean code on developer monitor"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-neutral-950/15" />
        </div>

        {/* Column 3 (3/12): Dark Stimulus Contact Info Block */}
        <div className="lg:col-span-3 bg-[#161616] px-8 py-16 text-neutral-300 sm:px-10 lg:py-20 flex flex-col justify-center">
          <h3 className="text-2xl font-light text-white">
            Contact <strong className="font-bold">Info</strong>
          </h3>
          <p className="mt-1.5 text-xs text-neutral-400">
            Belgrade, Serbia • Remote Ready
          </p>

          <ul className="mt-6 space-y-3.5 text-sm">
            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                Location
              </span>
              <span className="font-medium text-white">
                {contactInfo.location}
              </span>
            </li>

            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                Phone
              </span>
              <a
                href={contactInfo.phoneHref}
                className="font-medium text-[#E3AE57] hover:underline"
              >
                {contactInfo.phone}
              </a>
            </li>

            <li>
              <span className="block text-[11px] uppercase tracking-wider text-neutral-500">
                Email
              </span>
              <a
                href={`mailto:${contactInfo.email}`}
                className="font-medium text-[#E3AE57] hover:underline break-all"
              >
                {contactInfo.email}
              </a>
            </li>

            <li className="pt-2 flex flex-col gap-2">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white hover:text-[#E9724C] transition"
              >
                GitHub ↗
              </a>
              <a
                href={contactInfo.linkedin}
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

      {/* Footer */}
        <footer className="bg-white py-10 text-center text-xs text-neutral-500 border-t border-neutral-200">
        <p>
          © 2026 Predrag Ćurdić — Web, Mobile &amp; QA Automation Portfolio.
        </p>
      </footer>
    </>
  );
}
