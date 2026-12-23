import type { CSSProperties } from "react";
import Link from "next/link";
import { ThemeControl } from "@/components/ThemeControl";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Toolkit", href: "/#toolkit" },
  { label: "Credentials", href: "/#credentials" },
];

export function SiteHeader() {
  return (
    <header
      className="hero-load absolute inset-x-0 top-0 z-30"
      style={{ "--load-delay": "40ms" } as CSSProperties}
    >
      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-5 border-b border-border px-6 pb-5 pt-7 sm:px-10 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-16 lg:pb-6 lg:pt-8">
        <Link
          href="/#top"
          className="type-technical block max-w-[15rem] pr-10 text-[10px] leading-[1.5] text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:max-w-none sm:pr-0 sm:text-[11px]"
          aria-label="Software Engineering / Technical Operations / AI Engineering, back to top"
        >
          Software Engineering / Technical Operations / AI Engineering
        </Link>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] leading-none text-secondary sm:gap-x-7 lg:justify-end">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="site-nav-link editorial-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://www.linkedin.com/in/angelo-l-411b81246/"
                target="_blank"
                rel="noreferrer"
                className="site-nav-link editorial-underline"
              >
                LinkedIn ↗
              </a>
            </li>
            <li className="absolute right-6 top-6 sm:right-10 md:right-12 lg:static">
              <ThemeControl />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
