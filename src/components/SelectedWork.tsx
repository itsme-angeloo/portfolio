"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectMedia } from "@/components/ProjectMedia";
import { projects } from "@/data/projects";

export function SelectedWork() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedProject = projects[selectedIndex];
  const projectNumber = String(selectedIndex + 1).padStart(2, "0");

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="px-6 pb-28 pt-24 sm:px-10 sm:pb-32 sm:pt-28 md:px-12 md:pb-36 md:pt-32 lg:px-16"
    >
      <div className="reveal-rule mx-auto max-w-[1320px] border-t border-border pt-10 md:pt-12" data-reveal>
        <div className="grid grid-cols-4 gap-x-6 gap-y-8 md:grid-cols-12">
          <p className="type-technical col-span-4 uppercase text-secondary md:col-span-3" data-reveal data-path-target>
            FIG. 02 / Selected Work
          </p>
          <h2
            id="selected-work-heading"
            className="type-section col-span-4 max-w-[19ch] text-pretty text-[clamp(1.45rem,2.45vw,2.45rem)] font-medium leading-[1.12] text-primary md:col-span-6 md:col-start-5"
            data-reveal
          >
            A selection of tools, products and systems I&apos;ve built.
          </h2>
          <p className="type-technical col-span-4 uppercase text-tertiary md:col-span-3 md:justify-self-end">
            ARTISAN / Project Blueprints
          </p>
        </div>

        <div
          className="selected-work-showcase mt-16 md:mt-20"
          style={
            {
              "--blueprint-dash": 72 - selectedIndex * 15,
              "--blueprint-marker": `${selectedIndex * 21}px`,
            } as CSSProperties
          }
        >
          <div className="project-blueprint" aria-hidden="true">
            <svg viewBox="0 0 1200 690" preserveAspectRatio="none">
              <path className="project-blueprint__dimension" d="M28 62 H1172 M28 54 V70 M1172 54 V70 M28 622 H1172 M28 614 V630 M1172 614 V630 M452 44 V642 M444 44 H460 M444 642 H460" />
              <path className="project-blueprint__construction" d="M78 145 H1127 M78 510 H1127 M79 62 V622 M1089 62 V622 M355 88 V598 M509 88 V598 M1033 88 V598" />
              <path className="project-blueprint__ticks" d="M95 57 V67 M145 57 V67 M195 57 V67 M245 57 V67 M295 57 V67 M345 57 V67 M545 57 V67 M595 57 V67 M645 57 V67 M695 57 V67 M745 57 V67 M795 57 V67 M845 57 V67 M895 57 V67 M945 57 V67 M995 57 V67 M1045 57 V67 M1095 57 V67" />
              <path className="project-blueprint__registration" d="M35 333 h18 m-9 -9 v18 M433 625 h18 m-9 -9 v18 M1151 332 h18 m-9 -9 v18" />
              <path className="project-blueprint__selected" pathLength="100" d="M468 62 H1135" />
              <path className="project-blueprint__hover" pathLength="100" d="M91 600 H385 M1039 164 V506" />
              <circle className="project-blueprint__point" cx="452" cy="62" r="2" />
              <circle className="project-blueprint__point" cx="1033" cy="622" r="2" />
            </svg>
              <span className="project-blueprint__label project-blueprint__label--left">SECTION B / B</span>
            <span className="project-blueprint__label project-blueprint__label--right">REF. 002 / PROJECT STUDY</span>
            <span className="project-blueprint__marker" />
          </div>

          <div className="project-stack" role="group" aria-label="Select a project">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                selected={index === selectedIndex}
                stackLayer={(index - selectedIndex + projects.length) % projects.length}
                onSelect={() => setSelectedIndex(index)}
              />
            ))}
          </div>

          <article id="featured-project" className="project-feature" aria-labelledby="featured-project-title">
            <div className="project-feature__heading">
              <p className="type-technical uppercase text-tertiary" aria-live="polite" aria-atomic="true">
                PROJECT {projectNumber} / 04<span className="sr-only">: {selectedProject.name} selected</span>
              </p>
              <p className="type-technical uppercase text-secondary">{selectedProject.category}</p>
            </div>
            <div className="project-feature__copy" key={selectedProject.slug}>
              <h3 id="featured-project-title" className="type-project text-[clamp(2rem,3.6vw,3.7rem)] font-medium leading-[1.02] text-primary">
                {selectedProject.name}
              </h3>
              <p className="max-w-[48rem] text-[clamp(0.98rem,1.18vw,1.12rem)] leading-[1.5] text-secondary">
                {selectedProject.description}
              </p>
            </div>
            <div className="project-feature__media">
              <ProjectMedia
                projectName={selectedProject.name}
                projectIndex={selectedIndex + 1}
                variant="large"
                media={selectedProject.media}
              />
            </div>
            <div className="project-feature__footer">
              <ul className="project-feature__technologies" aria-label="Technologies used">
                {selectedProject.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <Link href={selectedProject.href} className="project-feature__link">
                View case study <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
