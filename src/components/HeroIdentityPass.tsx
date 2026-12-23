import Image from "next/image";

const tools = [
  { name: "Codex", image: "/hero/keychains/codex.png" },
  { name: "Claude", image: "/hero/keychains/claude.png" },
  { name: "DeepSeek", image: "/hero/keychains/deepseek.png" },
  { name: "Visual Studio Code", image: "/hero/keychains/vs-code.png" },
  { name: "Terminal", image: "/hero/keychains/terminal.png" },
] as const;

export function HeroIdentityPass() {
  return (
    <figure className="identity-pass">
      <svg className="identity-pass__lanyard" viewBox="0 0 640 295" aria-hidden="true">
        <defs>
          <linearGradient id="lanyard-fabric" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#080808" />
            <stop offset="0.28" stopColor="#181818" />
            <stop offset="0.58" stopColor="#222" />
            <stop offset="1" stopColor="#0a0a0a" />
          </linearGradient>
          <pattern id="lanyard-weave" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
            <path d="M0 0 V5 M2.5 0 V5" stroke="#858585" strokeWidth="0.35" opacity="0.25" />
          </pattern>
        </defs>
        <path className="identity-pass__strap-edge" d="M213 -32 C235 30 260 86 291 142 Q304 167 319 181" />
        <path className="identity-pass__strap" d="M213 -32 C235 30 260 86 291 142 Q304 167 319 181" />
        <path className="identity-pass__strap-weave" d="M213 -32 C235 30 260 86 291 142 Q304 167 319 181" />
        <path className="identity-pass__strap-stitch" d="M200 -30 C223 33 249 91 280 148 Q294 174 310 187" />
        <path className="identity-pass__strap-stitch" d="M226 -34 C248 27 271 80 302 135 Q315 159 328 175" />
        <path className="identity-pass__strap-edge" d="M425 -32 C410 28 385 91 354 143 Q339 170 320 181" />
        <path className="identity-pass__strap" d="M425 -32 C410 28 385 91 354 143 Q339 170 320 181" />
        <path className="identity-pass__strap-weave" d="M425 -32 C410 28 385 91 354 143 Q339 170 320 181" />
        <path className="identity-pass__strap-stitch" d="M412 -34 C398 27 373 86 343 137 Q329 161 310 175" />
        <path className="identity-pass__strap-stitch" d="M438 -29 C422 34 397 97 365 149 Q350 177 330 188" />
      </svg>

      <div className="identity-pass__hardware" aria-hidden="true">
        <span className="identity-pass__strap-loop" />
        <span className="identity-pass__clasp-sleeve" />
        <span className="identity-pass__swivel" />
        <span className="identity-pass__clasp" />
        <span className="identity-pass__split-ring" />
      </div>

      <div className="identity-pass__card">
        <div className="identity-pass__card-top">
          <span className="identity-pass__wordmark">ARTISAN<span aria-hidden="true"> /</span></span>
          <span className="identity-pass__card-slot" aria-hidden="true" />
          <span className="identity-pass__card-label">Identity pass</span>
        </div>
        <div className="identity-pass__portrait">
          <Image
            src="/hero/angelo-loreno.png"
            alt="Portrait of Angelo Loreno"
            fill
            sizes="(max-width: 640px) 220px, 340px"
            className="identity-pass__portrait-image"
            priority
          />
        </div>
        <div className="identity-pass__card-bottom">
          <span className="identity-pass__card-name">Angelo Loreno</span>
          <span className="identity-pass__card-role">Software Developer</span>
          <div className="identity-pass__tools" role="img" aria-label="Developer tools: Codex, Claude, DeepSeek, Visual Studio Code, and Terminal">
            {tools.map((tool) => (
              <span className="identity-pass__tool" key={tool.name}>
                <Image src={tool.image} alt="" fill sizes="40px" />
              </span>
            ))}
          </div>
          <span className="identity-pass__card-rule" aria-hidden="true" />
          <span className="identity-pass__card-foot">Applications / Integrations / Tools</span>
        </div>
      </div>
    </figure>
  );
}
