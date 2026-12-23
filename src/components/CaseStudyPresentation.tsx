import type { ReactNode } from "react";
import Link from "next/link";
import { projects, type ProjectSummary } from "@/data/projects";

type CaseStudyHeaderProps = {
  project: ProjectSummary;
  statement: ReactNode;
  summary: ReactNode;
  metadata: string[][];
};

export function CaseStudyHeader({
  project,
  statement,
  summary,
  metadata,
}: CaseStudyHeaderProps) {
  const projectNumber = String(projects.indexOf(project) + 1).padStart(2, "0");

  return (
    <header className="case-study-header px-6 pt-36 sm:px-10 sm:pt-40 md:px-12 lg:px-16">
      <div className="case-study-header__inner mx-auto max-w-[1320px]">
        <div className="case-study-header__drawing" aria-hidden="true">
          <svg viewBox="0 0 1320 660" preserveAspectRatio="none">
            <path className="case-drawing__measure" d="M34 96 H1286 M34 88 V104 M1286 88 V104 M34 544 H1286 M34 536 V552 M1286 536 V552 M72 96 V544 M64 96 H80 M64 544 H80 M1248 96 V544 M1240 96 H1256" />
            <path className="case-drawing__guide" d="M160 68 V582 M348 68 V582 M660 68 V582 M968 68 V582 M1160 68 V582 M34 218 H1286 M34 390 H1286 M112 618 H1208" />
            <path className="case-drawing__construction" d="M84 164 H1220 M84 484 H1220 M208 62 L1020 594 M332 576 L1088 116 M718 102 A242 242 0 0 1 1002 548 M400 514 A186 186 0 0 0 672 246" />
            <path className="case-drawing__registration" d="M24 96 h20 m-10 -10 v20 M1276 96 h20 m-10 -10 v20 M24 544 h20 m-10 -10 v20 M1276 544 h20 m-10 -10 v20 M650 208 h20 m-10 -10 v20 M958 390 h20 m-10 -10 v20" />
            <path className="case-drawing__ticks" d="M160 89 V103 M222 91 V101 M284 91 V101 M348 87 V105 M410 91 V101 M472 91 V101 M534 91 V101 M596 91 V101 M660 87 V105 M722 91 V101 M784 91 V101 M846 91 V101 M908 91 V101 M968 87 V105 M1030 91 V101 M1092 91 V101 M1160 87 V105 M1222 91 V101" />
            <path className="case-drawing__reveal" pathLength="100" d="M160 579 H1120 M1180 166 V494" />
            <circle className="case-drawing__point" cx="348" cy="96" r="2" /><circle className="case-drawing__point" cx="968" cy="390" r="2" /><circle className="case-drawing__point" cx="660" cy="544" r="2" />
          </svg>
          <span className="case-drawing__label case-drawing__label--left">SECTION A / A</span>
          <span className="case-drawing__label case-drawing__label--right">FIG. {projectNumber}.01 / SYSTEM STUDY</span>
          <span className="case-drawing__label case-drawing__label--bottom">ARTISAN / PROJECT ARCHIVE</span>
        </div>

        <div className="case-study-header__content">
          <div className="case-study-header__eyebrow type-technical uppercase text-secondary">
            <span>CASE STUDY {projectNumber} / 04</span>
            <span>{project.category}</span>
          </div>
          <div className="case-study-header__copy">
            <p className="type-technical uppercase text-tertiary">PROJECT DOSSIER / {projectNumber}</p>
            <h1 className="type-display case-study-header__title text-pretty text-primary" data-reveal>{project.name}</h1>
            <p className="case-study-header__statement text-pretty text-primary" data-reveal>{statement}</p>
            <p className="case-study-header__summary text-secondary" data-reveal>{summary}</p>
            <Link href="/#work" className="case-study-header__back type-technical uppercase text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
              <span aria-hidden="true">←</span> Back to selected work
            </Link>
          </div>
          <dl className="case-study-header__metadata">
            {metadata.map(([label, value]) => (
              <div key={label} className="case-study-header__metadata-item">
                <dt className="type-technical uppercase text-tertiary">{label}</dt>
                <dd className="text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </header>
  );
}

export function CaseStudyMedia({
  label,
  sourceHref,
  children,
}: {
  label: string;
  sourceHref?: string;
  children: ReactNode;
}) {
  return (
    <section className="case-study-media px-6 pb-20 sm:px-10 sm:pb-24 md:px-12 lg:px-16" aria-label={label}>
      <div className="case-study-media__inner mx-auto max-w-[1320px]" data-reveal>
        <div className="case-study-media__rail type-technical uppercase text-tertiary">
          <span>{label}</span>
          {sourceHref ? (
            <Link href={sourceHref} target="_blank" rel="noreferrer" className="case-study-media__source focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
              Open full-size image ↗
            </Link>
          ) : (
            <span>SECTION A / A / ELEVATION</span>
          )}
        </div>
        <div className="case-study-media__frame">{children}</div>
        <div className="case-study-media__baseline" aria-hidden="true"><span /><span /><span /></div>
      </div>
    </section>
  );
}

export function CaseStudySection({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="case-study-section px-6 py-16 sm:px-10 sm:py-20 md:px-12 lg:px-16">
      <div className="case-study-section__inner reveal-rule mx-auto max-w-[1320px]" data-reveal>
        <div className="case-study-section__index type-technical uppercase text-secondary" data-path-target>
          <span className="case-study-section__number" aria-hidden="true" />
          <span>{kicker}</span>
        </div>
        <div className="case-study-section__body">
          <h2 className="type-section case-study-section__title text-pretty font-medium text-primary">{title}</h2>
          <div className="case-study-section__content">{children}</div>
        </div>
      </div>
    </section>
  );
}
