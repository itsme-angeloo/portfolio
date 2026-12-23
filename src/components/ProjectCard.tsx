import type { CSSProperties } from "react";
import type { ProjectSummary } from "@/data/projects";

type ProjectCardProps = {
  project: ProjectSummary;
  index: number;
  selected: boolean;
  stackLayer: number;
  onSelect: () => void;
};

export function ProjectCard({ project, index, selected, stackLayer, onSelect }: ProjectCardProps) {
  return (
    <article
      className="project-sheet"
      data-stack-layer={stackLayer}
      data-selected={selected}
      style={
        {
          "--stack-layer": stackLayer,
          "--sheet-rotation": `${index % 2 === 0 ? -0.45 : 0.45}deg`,
        } as CSSProperties
      }
    >
      <button
        type="button"
        className="project-sheet-link project-sheet-selector group"
        aria-label={`Select project ${String(index + 1).padStart(2, "0")} of 04: ${project.name}`}
        aria-pressed={selected}
        aria-controls="featured-project"
        onClick={onSelect}
      >
        <span className="project-sheet__top type-technical">
          <span>{String(index + 1).padStart(2, "0")} / 04</span>
          <span className="project-sheet__category">{project.category}</span>
        </span>
        <span className="project-sheet__draft" aria-hidden="true">
          <span className="project-sheet__draft-number">{String(index + 1).padStart(2, "0")}</span>
          <span className="project-sheet__draft-line" />
        </span>
        <span className="project-sheet__bottom">
          <span className="project-sheet__name type-project">{project.name}</span>
          <span className="project-sheet__select-mark" aria-hidden="true">↗</span>
        </span>
      </button>
    </article>
  );
}
