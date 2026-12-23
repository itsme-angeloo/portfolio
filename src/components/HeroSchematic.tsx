"use client";

import { useRef } from "react";
import { useScrollTrace } from "@/components/TechnicalTrace";

/** Decorative system-flow drawing; the marked routes share Phase 1 scroll motion. */
export function HeroSchematic() {
  const svgRef = useRef<SVGSVGElement>(null);
  useScrollTrace(svgRef);

  return (
    <svg
      ref={svgRef}
      className="hero-schematic technical-trace h-full w-full"
      viewBox="0 0 560 560"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="hero-schematic__frame">
        <path d="M48 116V48H116M444 48H512V116M48 444V512H116M444 512H512V444" />
        <path d="M280 48V98M280 462V512M48 280H98M462 280H512" />
        <path d="M48 178H70M48 382H70M490 178H512M490 382H512" />
      </g>

      <g className="hero-schematic__guide">
        <path d="M70 148H164V208H222M70 396H160V352H222" />
        <path d="M490 118H402V208H338M490 420H408V352H338" />
        <path d="M280 98V202M280 358V462" />
        <circle cx="280" cy="280" r="78" />
        <circle cx="280" cy="280" r="48" />
        <path d="M258 280H302M280 258V302" />
      </g>

      <g className="hero-schematic__routes">
        <path data-trace-path data-trace-from="0" data-trace-to="0.62" className="technical-trace__path" pathLength={100} d="M70 148H164V208H222V258H234" />
        <path data-trace-path data-trace-from="0.16" data-trace-to="0.8" className="technical-trace__path" pathLength={100} d="M70 396H160V352H222V302H234" />
        <path data-trace-path data-trace-from="0.28" data-trace-to="0.9" className="technical-trace__path" pathLength={100} d="M490 118H402V208H338V258H326" />
        <path data-trace-path data-trace-from="0.42" data-trace-to="1" className="technical-trace__path" pathLength={100} d="M490 420H408V352H338V302H326" />
      </g>

      <g className="hero-schematic__fixed-nodes">
        <circle cx="280" cy="280" r="5" />
        <circle cx="280" cy="202" r="2" />
        <circle cx="280" cy="358" r="2" />
      </g>
      <circle data-trace-node data-trace-at="0.29" className="technical-trace__node" cx="164" cy="208" r="3" />
      <circle data-trace-node data-trace-at="0.48" className="technical-trace__node" cx="222" cy="352" r="3" />
      <circle data-trace-node data-trace-at="0.63" className="technical-trace__node" cx="402" cy="208" r="3" />
      <circle data-trace-node data-trace-at="0.78" className="technical-trace__node" cx="408" cy="352" r="3" />

      <g className="hero-schematic__marks">
        <path d="M116 142V154M110 148H122M478 112V124M472 118H484" />
        <path d="M116 390V402M110 396H122M478 414V426M472 420H484" />
      </g>
    </svg>
  );
}
