import type { CSSProperties } from "react";
import { HeroIdentityPass } from "@/components/HeroIdentityPass";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero-cursor-glow hero-worn relative isolate overflow-hidden"
    >
      <h1 id="hero-heading" className="sr-only">ARTISAN</h1>
      <div className="hero-worn__stage">
        <p
          className="hero-load hero-worn__intro text-pretty text-secondary"
          style={{ "--load-delay": "280ms" } as CSSProperties}
        >
          I&apos;m exploring software engineering, technical operations, and AI
          engineering through web applications, integrations, and practical tools.
        </p>
        <div className="hero-worn__wordmark" aria-hidden="true">ARTISAN</div>
        <div className="hero-worn__blueprint" aria-hidden="true">
          <svg viewBox="0 0 1320 850" preserveAspectRatio="xMidYMid meet">
            <path className="hero-worn__dimension" d="M110 320 H1210 M110 312 V328 M1210 312 V328 M110 560 H1210 M110 552 V568 M1210 552 V568 M85 320 V560 M77 320 H93 M77 560 H93 M1235 320 V560 M1227 320 H1243" />
            <path className="hero-worn__construction" d="M182 260 V653 M315 278 V660 M471 278 V660 M659 244 V695 M836 278 V660 M996 278 V660 M1138 260 V653 M106 442 H1214 M130 592 H1190 M233 305 L1001 617 M911 201 L1179 468" />
            <path className="hero-worn__letter-guides" d="M190 304 V571 M315 304 V571 M471 304 V571 M837 304 V571 M995 304 V571 M1138 304 V571 M183 278 H1138 M183 600 H1138" />
            <path className="hero-worn__arcs" d="M341 560 A244 244 0 0 1 706 323 M778 328 A188 188 0 0 1 964 606 M638 608 A246 246 0 0 0 1050 409" />
            <path className="hero-worn__registration" d="M135 557 h22 m-11 -11 v22 M1044 322 h22 m-11 -11 v22 M321 616 h22 m-11 -11 v22 M842 622 h22 m-11 -11 v22 M1201 320 h18 m-9 -9 v18" />
            <path className="hero-worn__ticks" d="M182 314 V326 M226 314 V326 M270 314 V326 M315 310 V330 M359 314 V326 M403 314 V326 M447 314 V326 M491 314 V326 M535 314 V326 M579 314 V326 M623 310 V330 M667 314 V326 M711 314 V326 M755 314 V326 M799 314 V326 M843 314 V326 M887 314 V326 M931 314 V326 M975 314 V326 M1019 314 V326 M1063 314 V326 M1107 314 V326" />
            <circle className="hero-worn__points" cx="315" cy="320" r="2" /><circle className="hero-worn__points" cx="471" cy="560" r="2" /><circle className="hero-worn__points" cx="836" cy="320" r="2" /><circle className="hero-worn__points" cx="996" cy="560" r="2" />
            <path className="hero-worn__reveal" d="M185 286 H1136 M321 616 H899 M1110 390 V628" />
          </svg>
          <span className="hero-worn__blueprint-label hero-worn__blueprint-label--top">FIG. 01 / IDENTITY SYSTEM<br />SOFTWARE ENGINEERING<br />TECHNICAL OPERATIONS / AI ENGINEERING</span>
          <span className="hero-worn__blueprint-label hero-worn__blueprint-label--left">SECTION A / A</span>
          <span className="hero-worn__blueprint-label hero-worn__blueprint-label--bottom-left">FIG. 01<br />ELEVATION</span>
          <span className="hero-worn__blueprint-label hero-worn__blueprint-label--right">REF. 001<br />ARTISAN / PERSONAL BRAND</span>
        </div>
        <div className="hero-visual hero-visual--identity hero-worn__visual">
          <HeroIdentityPass />
        </div>
        <div
          className="hero-load hero-worn__actions flex flex-wrap items-center gap-4"
          style={{ "--load-delay": "360ms" } as CSSProperties}
        >
          <a href="#work" className="hero-action hero-action--primary">
            Explore selected work <span aria-hidden="true">↗</span>
          </a>
          <a
            href="mailto:angelogarcialoreno@gmail.com"
            className="hero-action hero-action--secondary"
          >
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
