import { resume } from "@/data/resume";

export function Footer() {
  return (
    <footer className="contact-editorial relative z-10 px-6 pb-8 pt-4 sm:px-10 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1320px]">
        <div
          className="reveal-rule grid grid-cols-1 gap-10 border-t border-border pb-24 pt-10 sm:pb-28 md:grid-cols-12 md:pb-32 md:pt-12"
          data-reveal
        >
          <div className="section-blueprint contact-editorial__drawing" aria-hidden="true">
            <svg viewBox="0 0 1200 640" preserveAspectRatio="none" focusable="false">
              <path className="section-blueprint__measure" d="M40 56 H1160 M40 48 V64 M1160 48 V64 M320 592 H1138 M320 584 V600 M1138 584 V600 M1140 98 V560 M1132 98 H1148 M1132 560 H1148" />
              <path className="section-blueprint__guide" d="M305 82 V548 M945 80 V560 M70 190 H290 M998 190 H1140 M61 475 H318 M930 475 H1150" />
              <path className="section-blueprint__construction" d="M60 109 V531 M1028 90 V526 M32 334 H255 M990 334 H1168 M323 542 H902 M903 163 A190 190 0 0 1 1066 482 M980 146 L1138 328" />
              <path className="section-blueprint__ticks" d="M104 50 V62 M168 50 V62 M232 50 V62 M296 50 V62 M360 50 V62 M424 50 V62 M488 50 V62 M552 50 V62 M616 48 V64 M680 50 V62 M744 50 V62 M808 50 V62 M872 50 V62 M936 50 V62 M1000 50 V62 M1064 50 V62 M1128 50 V62 M1134 158 H1146 M1134 226 H1146 M1134 294 H1146 M1134 362 H1146 M1134 430 H1146 M1134 498 H1146" />
              <path className="section-blueprint__registration" d="M60 190 h18 m-9 -9 v18 M1118 190 h18 m-9 -9 v18 M304 543 h18 m-9 -9 v18 M1132 561 h18 m-9 -9 v18" />
              <path className="section-blueprint__reveal" pathLength="100" d="M805 592 H1138 M955 335 H1126 M320 80 H550" />
              <circle className="section-blueprint__point" cx="305" cy="190" r="2" /><circle className="section-blueprint__point" cx="945" cy="475" r="2" /><circle className="section-blueprint__point" cx="1140" cy="334" r="2" />
            </svg>
            <span className="section-blueprint__annotation contact-editorial__annotation--left">SECTION D / D<br />CONTACT / STUDY 06</span>
            <span className="section-blueprint__annotation contact-editorial__annotation--right">REF. 006 / CONNECTION</span>
          </div>
          <p className="type-technical relative z-10 uppercase text-secondary md:col-span-3" data-reveal>
            Section 06 / Contact
          </p>
          <div className="contact-editorial__content relative z-10 md:col-span-9 md:col-start-4" data-reveal>
            <h2
              className="type-section max-w-[22ch] text-[clamp(2.1rem,4.2vw,4.75rem)] font-medium leading-[1.08] text-primary"
              data-path-target
            >
              Have a product, workflow, or technical problem worth solving?
            </h2>

            <p className="type-body mt-8 max-w-[38rem] text-[clamp(1.02rem,1.35vw,1.22rem)] text-secondary">
              I&apos;m open to full-time software roles, freelance projects,
              and collaborations where I can build, automate, integrate, or
              improve existing systems.
            </p>

            <a
              href="mailto:angelogarcialoreno@gmail.com"
              className="contact-editorial__action group mt-12 inline-flex items-center gap-8 border-b border-primary pb-3 text-[clamp(1.15rem,1.75vw,1.55rem)] font-medium leading-none text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
            >
              Start a conversation{" "}
              <span aria-hidden="true" className="transition-transform duration-300 ease-out group-hover:translate-x-1">
                →
              </span>
            </a>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-secondary">
              <a href="mailto:angelogarcialoreno@gmail.com" className="hover:text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
                {resume.contact.email}
              </a>
              <a href="mailto:angelo.loreno@protonmail.com" className="hover:text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
                angelo.loreno@protonmail.com
              </a>
            </div>

            <nav aria-label="Contact links" className="mt-14">
              <ul className="flex flex-wrap gap-x-8 gap-y-4 text-[14px] leading-none text-secondary">
                <li>
                  <a
                    href="https://www.linkedin.com/in/angelo-l-411b81246/"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity duration-200 hover:opacity-60 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/itsme-angeloo"
                    target="_blank"
                    rel="noreferrer"
                    className="transition-opacity duration-200 hover:opacity-60 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                  >
                    GitHub ↗
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 border-t border-border pt-8 text-[13px] leading-none text-secondary md:grid-cols-[1fr_auto] md:items-end">
        <div data-reveal>
          <p className="font-medium text-primary">Angelo Loreno</p>
          <p className="mt-2">Software Engineering | Technical Operations | AI Engineering</p>
        </div>

        <div
          className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end"
          data-reveal
        >
          <a
            href="#top"
            className="transition-opacity duration-200 hover:opacity-60 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
          >
            Back to top
          </a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}
