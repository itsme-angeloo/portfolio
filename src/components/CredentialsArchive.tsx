"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type ArchiveCredential = {
  provider: string;
  title: string;
  date: string;
  tilt: string;
  certificateHref?: string;
  certificateImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

type ArchiveRange = {
  first: number;
  last: number;
  canPrevious: boolean;
  canNext: boolean;
};

const initialRange: ArchiveRange = {
  first: 1,
  last: 1,
  canPrevious: false,
  canNext: true,
};

export function CredentialsArchive({ credentials }: { credentials: ArchiveCredential[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<ArchiveRange>(initialRange);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const update = () => {
      const cards = Array.from(viewport.querySelectorAll<HTMLElement>(".credential-archive__item"));
      const bounds = viewport.getBoundingClientRect();
      const visible = cards.flatMap((card, index) => {
        const rect = card.getBoundingClientRect();
        const overlap = Math.max(0, Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left));
        return overlap >= Math.min(rect.width * 0.5, 80) ? [index + 1] : [];
      });
      const next: ArchiveRange = {
        first: visible[0] ?? 1,
        last: visible.at(-1) ?? 1,
        canPrevious: viewport.scrollLeft > 2,
        canNext: viewport.scrollLeft < viewport.scrollWidth - viewport.clientWidth - 2,
      };
      setRange((current) =>
        current.first === next.first &&
        current.last === next.last &&
        current.canPrevious === next.canPrevious &&
        current.canNext === next.canNext
          ? current
          : next,
      );
    };

    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    update();
    viewport.addEventListener("scroll", update, { passive: true });

    return () => {
      viewport.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [credentials.length]);

  const scrollOneCard = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const cards = viewport.querySelectorAll<HTMLElement>(".credential-archive__item");
    if (cards.length < 2) return;
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    viewport.scrollBy({
      left: step * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const number = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="credential-archive">
      <div className="credential-archive__header">
        <div>
          <p className="type-technical uppercase text-tertiary">ARTISAN / Certificate Archive</p>
          <p className="credential-archive__range" aria-live="polite" aria-atomic="true">
            {number(range.first)} to {number(range.last)} / {number(credentials.length)}
          </p>
        </div>
        <div className="credential-archive__controls" aria-label="Certificate archive controls">
          <button type="button" onClick={() => scrollOneCard(-1)} disabled={!range.canPrevious} aria-label="Previous certificate" className="credential-archive__control">←</button>
          <button type="button" onClick={() => scrollOneCard(1)} disabled={!range.canNext} aria-label="Next certificate" className="credential-archive__control">→</button>
        </div>
      </div>

      <div className="credential-archive__rail" aria-hidden="true"><span /></div>

      <div ref={viewportRef} className="credential-archive__viewport" role="region" aria-label="Certificates, scroll horizontally" tabIndex={0}>
        <ul className="credential-archive__track">
          {credentials.map((credential, index) => (
            <li className="credential-archive__item" key={`${credential.provider}-${credential.title}`}>
              <div className="credential-archive__card">
                <div className="credential-archive__meta type-technical uppercase">
                  <span>{credential.provider}</span>
                  <span>{number(index + 1)} / {number(credentials.length)}</span>
                </div>
                <div className="credential-archive__copy">
                  <h3>{credential.title}</h3>
                  <p>{credential.date}</p>
                </div>
                {credential.certificateImage ? (
                  <a
                    href={credential.certificateImage.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${credential.title} certificate`}
                    className="credential-archive__image-link"
                    style={{ "--certificate-rotation": credential.tilt } as CSSProperties}
                  >
                    <Image
                      src={credential.certificateImage.src}
                      alt={credential.certificateImage.alt}
                      width={credential.certificateImage.width}
                      height={credential.certificateImage.height}
                      sizes="(min-width: 1280px) 28vw, (min-width: 768px) 42vw, 85vw"
                      className="credential-archive__image"
                    />
                  </a>
                ) : credential.certificateHref ? (
                  <a
                    href={credential.certificateHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${credential.title} certificate PDF`}
                    className="credential-archive__image-link credential-archive__document-link"
                    style={{ "--certificate-rotation": credential.tilt } as CSSProperties}
                  >
                    <span className="type-technical">PDF / Open certificate ↗</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
