"use client";

import { useEffect, useRef, type RefObject } from "react";

type TechnicalTraceProps = {
  className?: string;
};

/** Draws marked SVG paths according to viewport position in either scroll direction. */
export function useScrollTrace(svgRef: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = svgRef.current;
    const paths = svg?.querySelectorAll<SVGPathElement>("[data-trace-path]");
    const nodes = svg?.querySelectorAll<SVGCircleElement>("[data-trace-node]");
    if (!svg || !paths || !nodes) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reducedMotion.matches) {
        paths.forEach((path) => (path.style.strokeDashoffset = "0"));
        nodes.forEach((node) => (node.style.opacity = "0.75"));
        return;
      }

      const bounds = svg.getBoundingClientRect();
      const start = window.innerHeight * 0.8;
      const end = window.innerHeight * 0.2;
      const travel = start - end + bounds.height;
      const progress = Math.min(1, Math.max(0, (start - bounds.top) / travel));

      paths.forEach((path) => {
        const from = Number(path.dataset.traceFrom ?? 0);
        const to = Number(path.dataset.traceTo ?? 1);
        const pathProgress = Math.min(1, Math.max(0, (progress - from) / (to - from)));
        path.style.strokeDashoffset = String(100 * (1 - pathProgress));
      });
      nodes.forEach((node) => {
        const at = Number(node.dataset.traceAt ?? 0.5);
        node.style.opacity = String(Math.min(0.75, Math.max(0, (progress - at) * 5)));
      });
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [svgRef]);
}

/** A small schematic path whose drawing progress follows its viewport position. */
export function TechnicalTrace({ className = "" }: TechnicalTraceProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  useScrollTrace(svgRef);

  return (
    <svg
      ref={svgRef}
      className={`technical-trace ${className}`}
      width="28"
      height="112"
      viewBox="0 0 28 112"
      aria-hidden="true"
      focusable="false"
    >
      <path
        data-trace-path
        className="technical-trace__path"
        d="M8 0V42H20V82H8V112"
        pathLength={100}
      />
      <circle data-trace-node data-trace-at="0.32" className="technical-trace__node" cx="20" cy="42" r="2" />
      <circle data-trace-node data-trace-at="0.74" className="technical-trace__node" cx="8" cy="82" r="2" />
    </svg>
  );
}
