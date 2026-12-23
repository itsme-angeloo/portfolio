import Link from "next/link";
import { projects } from "@/data/projects";

type ProjectLink = {
  label: string;
  href: string;
};

type ProjectCaseNavigationProps = {
  previous?: ProjectLink;
  next?: ProjectLink;
};

export function ProjectCaseNavigation({
  previous,
  next,
}: ProjectCaseNavigationProps) {
  return (
    <nav
      aria-label="Project navigation"
      className="case-study-nav px-6 pb-24 pt-4 sm:px-10 sm:pb-28 md:px-12 lg:px-16"
    >
      <div className="case-study-nav__inner mx-auto max-w-[1320px]">
        <p className="case-study-nav__eyebrow type-technical uppercase text-tertiary">ARTISAN / PROJECT ARCHIVE <span>SECTION B / B</span></p>
        <div className="case-study-nav__links">
        <Link
          href="/#work"
          className="case-study-nav__link text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          <span className="case-study-nav__arrow" aria-hidden="true">←</span><span><small>INDEX</small>Back to Selected Work</span>
        </Link>
        <div className="case-study-nav__adjacent">
          {previous ? (
            <Link
              href={previous.href}
              className="case-study-nav__link text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <span className="case-study-nav__arrow" aria-hidden="true">←</span><span><small>CASE STUDY {String(projects.findIndex((project) => project.href === previous.href) + 1).padStart(2, "0")} / 04</small>{previous.label}</span>
            </Link>
          ) : null}
          {next ? (
            <Link
              href={next.href}
              className="case-study-nav__link text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              <span><small>CASE STUDY {String(projects.findIndex((project) => project.href === next.href) + 1).padStart(2, "0")} / 04</small>{next.label}</span><span className="case-study-nav__arrow" aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
        </div>
      </div>
    </nav>
  );
}
