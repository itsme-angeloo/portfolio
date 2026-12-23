"use client";

import { useEffect, useRef, useState } from "react";
import { ResumeDocument } from "@/components/ResumeDocument";

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ResumeDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const background = Array.from(
      document.querySelectorAll<HTMLElement>("body > header, body > main, body > footer"),
    );
    const previousInert = background.map((element) => element.inert);
    const previousBodyOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const trigger = triggerRef.current;

    background.forEach((element) => { element.inert = true; });
    if (trigger) trigger.inert = true;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((element) => element.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      background.forEach((element, index) => { element.inert = previousInert[index]; });
      if (trigger) trigger.inert = false;
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      window.requestAnimationFrame(() => trigger?.focus());
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`resume-tab${isOpen ? " resume-tab--open" : ""}`}
        aria-label="Open resume"
        aria-controls="resume-drawer"
        aria-expanded={isOpen}
        tabIndex={isOpen ? -1 : 0}
        onClick={() => setIsOpen(true)}
      >
        <span className="resume-tab__label">RESUME</span>
        <span className="resume-tab__arrow" aria-hidden="true">→</span>
      </button>

      <div
        className={`resume-backdrop${isOpen ? " resume-backdrop--open" : ""}`}
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
      />

      <div
        id="resume-drawer"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Professional resume"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`resume-drawer${isOpen ? " resume-drawer--open" : ""}`}
      >
        <div className="resume-drawer__toolbar">
          <p className="resume-drawer__reference">ARTISAN / PERSONAL DOSSIER</p>
          <button
            ref={closeRef}
            type="button"
            className="resume-drawer__close"
            onClick={() => setIsOpen(false)}
          >
            <span aria-hidden="true">←</span> Close
          </button>
        </div>
        <div ref={scrollRef} className="resume-drawer__scroll">
          <ResumeDocument />
        </div>
      </div>
    </>
  );
}
