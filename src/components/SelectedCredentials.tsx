import { CredentialsArchive } from "@/components/CredentialsArchive";

type CertificateImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Credential = {
  title: string;
  date: string;
  tilt: string;
  certificateHref?: string;
  certificateImage?: CertificateImage;
};

const credentialGroups: {
  provider: string;
  credentials: Credential[];
}[] = [
  {
    provider: "Anthropic",
    credentials: [
      {
        title: "Introduction to agent skills",
        date: "April 2026",
        tilt: "-2deg",
        certificateImage: {
          src: "/credentials/anthropic/intro-to-agent-skills.png",
          alt: "Introduction to agent skills certificate",
          width: 1925,
          height: 1487,
        },
      },
      {
        title: "Claude with the Anthropic API",
        date: "May 2026",
        tilt: "1deg",
        certificateImage: {
          src: "/credentials/anthropic/claude-anthropic-api.jpeg",
          alt: "Claude with the Anthropic API certificate",
          width: 1746,
          height: 1286,
        },
      },
      {
        title: "Introduction to Model Context Protocol",
        date: "May 2026",
        tilt: "-1deg",
        certificateImage: {
          src: "/credentials/anthropic/intro-to-mcp.jpeg",
          alt: "Introduction to Model Context Protocol certificate",
          width: 1730,
          height: 1344,
        },
      },
      {
        title: "Claude Code in Action",
        date: "May 2026",
        tilt: "2deg",
        certificateImage: {
          src: "/credentials/anthropic/claude-code-in-action.jpeg",
          alt: "Claude Code in Action certificate",
          width: 1730,
          height: 1344,
        },
      },
    ],
  },
  {
    provider: "Google",
    credentials: [
      {
        title: "Cloud Technical Series, AI in Action",
        date: "April 2026",
        tilt: "-1.5deg",
        certificateImage: {
          src: "/credentials/google/cloud-tech-series.png",
          alt: "Cloud Technical Series AI in Action certificate",
          width: 1122,
          height: 1574,
        },
      },
    ],
  },
  {
    provider: "DICT",
    credentials: [
      {
        title: "Basic Cloud Computing",
        date: "April 2024",
        tilt: "-1deg",
        certificateHref: "/credentials/dict-basic-cloud-computing.pdf",
      },
      {
        title: "Intermediate Cloud Computing",
        date: "May 2024",
        tilt: "1.5deg",
        certificateHref: "/credentials/dict-intermediate-cloud-computing.pdf",
      },
    ],
  },
  {
    provider: "Great Learning",
    credentials: [
      {
        title: "Cloud Foundation",
        date: "April 2024",
        tilt: "1deg",
        certificateHref: "/credentials/great-learning-cloud-foundations.pdf",
      },
      {
        title: "React JS",
        date: "April 2024",
        tilt: "-1.5deg",
        certificateHref: "/credentials/great-learning-react-js.pdf",
      },
    ],
  },
  {
    provider: "freeCodeCamp",
    credentials: [
      {
        title: "Responsive Web Design",
        date: "2024",
        tilt: "1deg",
        certificateImage: {
          src: "/credentials/freecodecamp-responsive-web-development.png",
          alt: "freeCodeCamp Responsive Web Design certificate",
          width: 600,
          height: 407,
        },
      },
    ],
  },
  {
    provider: "Google Developer Group",
    credentials: [
      {
        title: "Membership",
        date: "2024",
        tilt: "-1deg",
        certificateHref: "/credentials/google-certificate-membership.pdf",
      },
    ],
  },
];

const developerProfiles = [
  {
    label: "Google for Developers ↗",
    href: "https://g.dev/dvlprangelogarcialoreno",
  },
  {
    label: "Credly by Pearson ↗",
    href: "https://www.credly.com/users/angelo-loreno",
  },
  {
    label: "DEV Community ↗",
    href: "https://dev.to/itsmeangeloo",
  },
];

export function SelectedCredentials() {
  const credentials = credentialGroups.flatMap((group) =>
    group.credentials.map((credential) => ({ ...credential, provider: group.provider })),
  );

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="px-6 pb-28 pt-4 sm:px-10 sm:pb-32 md:px-12 md:pb-36 lg:px-16"
    >
      <div
        className="reveal-rule mx-auto max-w-[1320px] border-t border-border pt-10 md:pt-12"
        data-reveal
      >
        <div className="grid grid-cols-4 gap-x-6 gap-y-12 md:grid-cols-12">
          <h2
            id="credentials-heading"
            className="type-technical col-span-4 uppercase text-secondary md:col-span-3"
            data-reveal
            data-path-target
          >
            Section 05 / Selected Credentials
          </h2>

          <div className="col-span-4 min-w-0 md:col-span-9 md:col-start-4" data-reveal>
            <CredentialsArchive credentials={credentials} />

            <div
              className="mt-16 border-t border-border pt-6"
            >
              <p className="type-technical uppercase text-secondary">
                Developer profiles
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-4 text-[14px] leading-none text-primary">
                {developerProfiles.map((profile) => (
                  <li key={profile.href}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-opacity duration-200 hover:opacity-60 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
