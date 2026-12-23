import { TechnicalTrace } from "@/components/TechnicalTrace";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="about-editorial relative px-6 pb-28 pt-22 sm:px-10 sm:pb-32 sm:pt-24 md:px-12 md:pb-36 md:pt-28 lg:px-16"
    >
      <TechnicalTrace className="absolute left-0 top-1/2 origin-left -translate-y-1/2 scale-[0.6] opacity-70 sm:left-3 sm:scale-100 md:left-5" />
      <div
        className="reveal-rule mx-auto max-w-[1320px] border-t border-border pt-10 md:pt-12"
        data-reveal
      >
        <div className="section-blueprint about-editorial__drawing" aria-hidden="true">
          <svg viewBox="0 0 1200 620" preserveAspectRatio="none" focusable="false">
            <path className="section-blueprint__measure" d="M35 46 H1165 M35 38 V54 M1165 38 V54 M35 574 H1165 M35 566 V582 M1165 566 V582 M102 88 V518 M94 88 H110 M94 518 H110" />
            <path className="section-blueprint__guide" d="M245 24 V578 M1080 42 V580 M178 128 H325 M905 128 H1148 M175 365 H310 M950 365 H1160 M223 527 H1050" />
            <path className="section-blueprint__construction" d="M165 70 V550 M1140 90 V520 M35 184 H180 M1030 184 H1165 M40 418 H220 M1015 418 H1160 M170 448 Q284 420 348 510 M1007 138 A178 178 0 0 1 1120 406" />
            <path className="section-blueprint__ticks" d="M155 40 V52 M220 40 V52 M285 40 V52 M350 40 V52 M415 40 V52 M480 40 V52 M545 40 V52 M610 38 V54 M675 40 V52 M740 40 V52 M805 40 V52 M870 40 V52 M935 40 V52 M1000 40 V52 M1065 40 V52 M1130 40 V52 M96 152 H108 M96 216 H108 M96 280 H108 M96 344 H108 M96 408 H108 M96 472 H108" />
            <path className="section-blueprint__registration" d="M186 128 h16 m-8 -8 v16 M1110 128 h16 m-8 -8 v16 M159 520 h16 m-8 -8 v16 M1082 518 h16 m-8 -8 v16" />
            <path className="section-blueprint__reveal" pathLength="100" d="M245 106 H420 M935 474 H1080 M205 528 H515" />
            <circle className="section-blueprint__point" cx="102" cy="128" r="2" /><circle className="section-blueprint__point" cx="1080" cy="365" r="2" /><circle className="section-blueprint__point" cx="223" cy="527" r="2" />
          </svg>
          <span className="section-blueprint__annotation about-editorial__annotation--left">SECTION C / C<br />PROFILE / STUDY 03</span>
          <span className="section-blueprint__annotation about-editorial__annotation--right">REF. 003<br />EDITORIAL ALIGNMENT</span>
        </div>
        <div className="relative z-10 grid grid-cols-4 gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-20">
          <h2
            id="about-heading"
            className="type-technical col-span-4 uppercase text-secondary md:col-span-3"
            data-reveal
            data-path-target
          >
            Section 03 / About
          </h2>

          <div
            className="about-editorial__biography type-body col-span-4 max-w-[44rem] text-pretty text-primary md:col-span-7 md:col-start-5"
            data-reveal
          >
            <p>
              I&apos;m Angelo, an early-career technology professional with hands-on
              experience across software development and technical support. I&apos;m
              especially interested in software engineering, technical
              operations, and AI engineering. I enjoy building products, working with
              AI models, and creating lightweight automations that make systems
              easier to use.
            </p>

            <p className="mt-8 text-secondary md:mt-10">
              I prefer thoughtful execution over rushing. I understand the
              problem first, move efficiently, and deliver work that is
              reliable and complete.
            </p>
          </div>

          <div className="about-editorial__notes col-span-4 grid gap-10 md:col-span-11 md:col-start-2 md:grid-cols-2 md:gap-16" data-reveal>
            <div className="about-editorial__note max-w-[19rem]">
              <p className="type-technical mb-4 uppercase text-tertiary">Personal API</p>
              <p className="text-[clamp(1rem,1.25vw,1.2rem)] font-medium leading-[1.45] text-secondary">
                The API between ideas, managers, and AI models.
              </p>
            </div>
            <p className="about-editorial__note max-w-[31rem] text-pretty text-[clamp(1.05rem,1.35vw,1.3rem)] leading-[1.48] text-secondary">
              I care about finishing what I start and delivering work I can stand
              behind.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
