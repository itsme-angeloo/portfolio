import type { ReactNode } from "react";
import Image from "next/image";

type ToolkitGroup = {
  title: string;
  items: {
    name: string;
    meta?: string;
    icon: ToolkitIconName;
  }[];
};

type ToolkitIconName =
  | "laravel"
  | "filament"
  | "react"
  | "express"
  | "digitalocean"
  | "wordpress"
  | "docker"
  | "codex"
  | "claude"
  | "deepseek";

const toolkitGroups: ToolkitGroup[] = [
  {
    title: "Development & Infrastructure",
    items: [
      { name: "Laravel", icon: "laravel" },
      { name: "Filament", icon: "filament" },
      { name: "React", icon: "react" },
      { name: "Express.js", icon: "express" },
      { name: "DigitalOcean", icon: "digitalocean" },
      { name: "WordPress", icon: "wordpress" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    title: "AI Development",
    items: [
      { name: "Codex", meta: "Model metadata: GPT-5.5", icon: "codex" },
      { name: "Claude Code", meta: "Model metadata: Sonnet 5", icon: "claude" },
      { name: "DeepSeek", icon: "deepseek" },
    ],
  },
];

export function Toolkit() {
  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="px-6 pb-28 pt-4 sm:px-10 sm:pb-32 md:px-12 md:pb-36 lg:px-16"
    >
      <div
        className="reveal-rule mx-auto max-w-[1320px] border-t border-border pt-10 md:pt-12"
        data-reveal
      >
        <div className="grid grid-cols-4 gap-x-6 gap-y-12 md:grid-cols-12">
          <h2
            id="toolkit-heading"
            className="type-technical col-span-4 uppercase text-secondary md:col-span-3"
            data-reveal
            data-path-target
          >
            Section 04 / Toolkit
          </h2>

          <div className="col-span-4 md:col-span-9 md:col-start-4">
            <div className="toolkit-topology">
              {toolkitGroups.map((group, index) => (
                <section
                  key={group.title}
                  aria-labelledby={`toolkit-${index}`}
                  className="toolkit-system"
                  data-reveal
                >
                  <div className="section-blueprint toolkit-system__drawing" aria-hidden="true">
                    <svg viewBox="0 0 1000 430" preserveAspectRatio="none" focusable="false">
                      <path className="section-blueprint__measure" d="M24 29 H976 M24 21 V37 M976 21 V37 M24 399 H976 M24 391 V407 M976 391 V407 M966 56 V375 M958 56 H974 M958 375 H974" />
                      <path className="section-blueprint__guide" d="M250 45 V390 M730 48 V390 M60 116 H318 M710 116 H960 M60 314 H318 M710 314 H960" />
                      <path className="section-blueprint__construction" d="M68 54 V374 M928 52 V375 M34 213 H196 M813 213 H976 M230 371 H785 M652 55 A184 184 0 0 1 854 327" />
                      <path className="section-blueprint__ticks" d="M90 24 V34 M150 24 V34 M210 24 V34 M270 24 V34 M330 24 V34 M390 24 V34 M450 24 V34 M510 21 V37 M570 24 V34 M630 24 V34 M690 24 V34 M750 24 V34 M810 24 V34 M870 24 V34 M930 24 V34 M961 99 H971 M961 154 H971 M961 209 H971 M961 264 H971 M961 319 H971" />
                      <path className="section-blueprint__registration" d="M24 212 h18 m-9 -9 v18 M478 29 h18 m-9 -9 v18 M949 399 h18 m-9 -9 v18" />
                      <path className="section-blueprint__reveal" pathLength="100" d="M76 372 H260 M715 382 H913" />
                      <circle className="section-blueprint__point" cx="250" cy="116" r="2" /><circle className="section-blueprint__point" cx="730" cy="314" r="2" />
                    </svg>
                    <span className="section-blueprint__annotation toolkit-system__annotation">NODE MAP / {String(group.items.length).padStart(2, "0")}<br />CATEGORY CONNECTIONS</span>
                  </div>
                  <div className="toolkit-system__hub">
                    <span className="type-technical text-tertiary" aria-hidden="true">
                      SYS. {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 id={`toolkit-${index}`} className="toolkit-system__title">
                      {group.title}
                    </h3>
                    <svg className="toolkit-system__mark" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                      <path d="M10 0v20M0 10h20" />
                      <circle cx="10" cy="10" r="2" />
                    </svg>
                  </div>

                  <ul className="toolkit-system__nodes">
                    {group.items.map((item, itemIndex) => (
                      <li
                        key={item.name}
                        className="toolkit-system__node group"
                      >
                        <ToolkitIcon name={item.icon} />
                        <div className="min-w-0">
                          <p className="toolkit-system__node-name">
                            {item.name}
                          </p>
                          {item.meta ? (
                            <p className="mt-2 text-[12px] leading-snug text-tertiary">
                              {item.meta}
                            </p>
                          ) : null}
                        </div>
                        <span className="toolkit-system__node-index type-technical" aria-hidden="true">
                          {String(itemIndex + 1).padStart(2, "0")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ToolkitIcon({ name }: { name: ToolkitIconName }) {
  const asset = toolkitAssets[name];

  return (
    <span
      aria-hidden="true"
      className={`toolkit-system__icon inline-flex shrink-0 items-center justify-center ${asset ? "" : "toolkit-system__icon--fallback"}`}
    >
      {asset ? (
        <Image
          src={asset}
          alt=""
          width={64}
          height={64}
          sizes="64px"
          className={`toolkit-system__icon-image${name === "filament" ? " toolkit-system__icon-image--wide" : ""}`}
        />
      ) : toolkitIcons[name]}
    </span>
  );
}

const toolkitAssets: Partial<Record<ToolkitIconName, string>> = {
  laravel: "/toolkit/laravel.png",
  filament: "/toolkit/filament.png",
  react: "/toolkit/react.png",
  express: "/toolkit/express.png",
  wordpress: "/toolkit/wordpress.png",
  docker: "/toolkit/docker.png",
  codex: "/toolkit/gpt.png",
  claude: "/toolkit/claude.png",
  deepseek: "/toolkit/deepseek.png",
  digitalocean: "/toolkit/digitalocean.png"
};

const iconProps = {
  className: "h-5 w-5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.55,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const toolkitIcons: Partial<Record<ToolkitIconName, ReactNode>> = {
  laravel: (
    <svg {...iconProps}>
      <path d="M4.5 5.75 9 3.3l4.5 2.45v5.1L9 13.3l-4.5-2.45z" />
      <path d="M13.5 5.75 18 3.3l1.5.82v5.1L15 11.67l-1.5-.82" />
      <path d="m9 13.3 4.5 2.45 4.5-2.45v-4.1" />
      <path d="M4.5 10.85v5.1L9 18.4l4.5-2.65" />
    </svg>
  ),
  filament: (
    <svg {...iconProps}>
      <path d="M5 5.5h11.5" />
      <path d="M5 12h9.5" />
      <path d="M5 18.5h6.75" />
      <path d="M16.5 5.5 11.75 12l4.75 6.5" />
    </svg>
  ),
  react: (
    <svg {...iconProps}>
      <ellipse cx="12" cy="12" rx="8.4" ry="3.1" />
      <ellipse cx="12" cy="12" rx="8.4" ry="3.1" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="8.4" ry="3.1" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none" />
    </svg>
  ),
  digitalocean: (
    <svg {...iconProps}>
      <path d="M12.5 4.25a7.25 7.25 0 1 1-7.25 7.25" />
      <path d="M5.25 15.5h3.25v3.25H5.25z" />
      <path d="M8.5 18.75h2.45v2.45H8.5z" />
      <path d="M3.2 13.45h2.05v2.05H3.2z" />
    </svg>
  ),
  wordpress: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M7.25 8.6h2.2" />
      <path d="M14.1 8.6h2.4" />
      <path d="M7.6 8.6 10.7 17l1.35-3.85" />
      <path d="M11.05 8.6 14.2 17l2.55-7.15" />
      <path d="M15.65 8.6c1.2 1.65 1.05 3.2.2 5.25" />
    </svg>
  ),
  codex: (
    <svg {...iconProps}>
      <path d="m9.25 8.25-3.5 3.75 3.5 3.75" />
      <path d="m14.75 8.25 3.5 3.75-3.5 3.75" />
      <path d="m13.15 6.5-2.3 11" />
      <path d="M4.25 4.25h15.5v15.5H4.25z" />
    </svg>
  ),
  claude: (
    <svg {...iconProps}>
      <path d="m12 3.75 2.45 5.8 5.8 2.45-5.8 2.45L12 20.25l-2.45-5.8L3.75 12l5.8-2.45z" />
      <path d="m12 8.25.95 2.8 2.8.95-2.8.95-.95 2.8-.95-2.8-2.8-.95 2.8-.95z" />
    </svg>
  ),
};
