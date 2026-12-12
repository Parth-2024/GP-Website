import { ServiceSlug } from "@/types";

/**
 * Architectural abstract network illustration for the Homepage Hero.
 * Built as crisp inline SVG matching GP Tech's Navy / Electric Blue / Cyan palette.
 */
export function HeroNetworkVisual() {
  return (
    <div
      className="relative mx-auto w-full max-w-[520px]"
      aria-hidden="true"
    >
      <div className="absolute -inset-6 rounded-full bg-[#2878E5]/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-[#2878E5]/30 bg-[#0D182B]/90 p-5 shadow-2xl shadow-black/50">
        <div className="mb-4 flex items-center justify-between border-b border-[#94A3B8]/15 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#21C5E8]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#94A3B8]">
              GP Tech Connected Ecosystem
            </span>
          </div>
          <span className="rounded border border-[#21C5E8]/30 bg-[#21C5E8]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#21C5E8]">
            5 Verticals
          </span>
        </div>

        <svg
          viewBox="0 0 480 340"
          className="h-auto w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gp-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2878E5" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#21C5E8" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id="gp-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#21C5E8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g stroke="#94A3B8" strokeOpacity="0.08" strokeWidth="1">
            <line x1="0" y1="68" x2="480" y2="68" />
            <line x1="0" y1="136" x2="480" y2="136" />
            <line x1="0" y1="204" x2="480" y2="204" />
            <line x1="0" y1="272" x2="480" y2="272" />
            <line x1="96" y1="0" x2="96" y2="340" />
            <line x1="192" y1="0" x2="192" y2="340" />
            <line x1="288" y1="0" x2="288" y2="340" />
            <line x1="384" y1="0" x2="384" y2="340" />
          </g>

          <circle cx="240" cy="170" r="120" fill="url(#gp-core-glow)" />

          <g stroke="url(#gp-line-grad)" strokeWidth="1.75" strokeDasharray="4 4">
            <line x1="240" y1="170" x2="96" y2="74" />
            <line x1="240" y1="170" x2="384" y2="74" />
            <line x1="240" y1="170" x2="82" y2="232" />
            <line x1="240" y1="170" x2="398" y2="232" />
            <line x1="240" y1="170" x2="240" y2="288" />
          </g>

          <polygon
            points="240,94 312,132 312,208 240,246 168,208 168,132"
            stroke="#2878E5"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            fill="#14243B"
            fillOpacity="0.45"
          />
          <circle
            cx="240"
            cy="170"
            r="38"
            fill="#0B1220"
            stroke="#21C5E8"
            strokeWidth="2"
          />
          <text
            x="240"
            y="166"
            textAnchor="middle"
            fill="#F4F7FB"
            fontSize="13"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            GP TECH
          </text>
          <text
            x="240"
            y="183"
            textAnchor="middle"
            fill="#21C5E8"
            fontSize="8.5"
            letterSpacing="1.2"
            fontFamily="sans-serif"
          >
            ROADMAP
          </text>

          {/* 01 Web & App Development */}
          <g transform="translate(24, 44)">
            <rect
              width="140"
              height="48"
              rx="8"
              fill="#14243B"
              stroke="#2878E5"
              strokeOpacity="0.55"
            />
            <circle cx="18" cy="24" r="5" fill="#21C5E8" />
            <text x="30" y="21" fill="#F4F7FB" fontSize="11" fontWeight="600">
              01 Web &amp; Apps
            </text>
            <text x="30" y="36" fill="#94A3B8" fontSize="9">
              Digital Experiences
            </text>
          </g>

          {/* 02 Business Automation */}
          <g transform="translate(316, 44)">
            <rect
              width="140"
              height="48"
              rx="8"
              fill="#14243B"
              stroke="#2878E5"
              strokeOpacity="0.55"
            />
            <circle cx="18" cy="24" r="5" fill="#2878E5" />
            <text x="30" y="21" fill="#F4F7FB" fontSize="11" fontWeight="600">
              02 Automation
            </text>
            <text x="30" y="36" fill="#94A3B8" fontSize="9">
              Connected Workflows
            </text>
          </g>

          {/* 03 AI & Agent Workflows */}
          <g transform="translate(14, 208)">
            <rect
              width="148"
              height="48"
              rx="8"
              fill="#14243B"
              stroke="#2878E5"
              strokeOpacity="0.55"
            />
            <circle cx="18" cy="24" r="5" fill="#21C5E8" />
            <text x="30" y="21" fill="#F4F7FB" fontSize="11" fontWeight="600">
              03 AI &amp; Agents
            </text>
            <text x="30" y="36" fill="#94A3B8" fontSize="9">
              RAG &amp; Multi-Agent
            </text>
          </g>

          {/* 04 Cloud & Custom Software */}
          <g transform="translate(318, 208)">
            <rect
              width="148"
              height="48"
              rx="8"
              fill="#14243B"
              stroke="#2878E5"
              strokeOpacity="0.55"
            />
            <circle cx="18" cy="24" r="5" fill="#2878E5" />
            <text x="30" y="21" fill="#F4F7FB" fontSize="11" fontWeight="600">
              04 Cloud Software
            </text>
            <text x="30" y="36" fill="#94A3B8" fontSize="9">
              SaaS &amp; Enterprise
            </text>
          </g>

          {/* 05 Autonomous Infrastructure */}
          <g transform="translate(152, 276)">
            <rect
              width="176"
              height="46"
              rx="8"
              fill="#14243B"
              stroke="#21C5E8"
              strokeOpacity="0.55"
            />
            <circle cx="18" cy="23" r="5" fill="#21C5E8" />
            <text x="30" y="20" fill="#F4F7FB" fontSize="11" fontWeight="600">
              05 Autonomous Infra
            </text>
            <text x="30" y="35" fill="#94A3B8" fontSize="9">
              DevOps, IaC &amp; Reliability
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Distinct technical schematic illustration per service vertical.
 */
export function ServiceHeroVisual({ variant }: { variant: ServiceSlug }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-[#2878E5]/30 bg-[#0D182B] p-6 shadow-2xl shadow-black/40"
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
        <span>Technical Schematic</span>
        <span className="text-[#21C5E8]">{variant.replaceAll("-", " / ")}</span>
      </div>

      {variant === "web-app-development" && (
        <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
          <rect width="420" height="260" rx="12" fill="#0B1220" />
          <rect x="24" y="24" width="286" height="196" rx="10" fill="#14243B" stroke="#2878E5" strokeOpacity="0.6" strokeWidth="1.5" />
          <line x1="24" y1="52" x2="310" y2="52" stroke="#94A3B8" strokeOpacity="0.2" />
          <circle cx="42" cy="38" r="4" fill="#21C5E8" />
          <circle cx="56" cy="38" r="4" fill="#2878E5" />
          <circle cx="70" cy="38" r="4" fill="#475569" />
          <rect x="42" y="70" width="160" height="16" rx="4" fill="#2878E5" fillOpacity="0.4" />
          <rect x="42" y="96" width="240" height="10" rx="3" fill="#94A3B8" fillOpacity="0.25" />
          <rect x="42" y="114" width="210" height="10" rx="3" fill="#94A3B8" fillOpacity="0.2" />
          <rect x="42" y="142" width="76" height="58" rx="6" fill="#0B1220" stroke="#21C5E8" strokeOpacity="0.5" />
          <rect x="128" y="142" width="76" height="58" rx="6" fill="#0B1220" stroke="#2878E5" strokeOpacity="0.5" />
          <rect x="214" y="142" width="76" height="58" rx="6" fill="#0B1220" stroke="#2878E5" strokeOpacity="0.5" />
          <rect x="322" y="64" width="76" height="156" rx="12" fill="#0D182B" stroke="#21C5E8" strokeWidth="1.8" />
          <rect x="334" y="84" width="52" height="14" rx="3" fill="#21C5E8" fillOpacity="0.35" />
          <rect x="334" y="108" width="52" height="36" rx="4" fill="#14243B" stroke="#2878E5" strokeOpacity="0.5" />
          <rect x="334" y="152" width="52" height="36" rx="4" fill="#14243B" stroke="#2878E5" strokeOpacity="0.5" />
          <text x="210" y="244" textAnchor="middle" fill="#94A3B8" fontSize="10">Web Platforms, PWAs &amp; Android / iOS Apps</text>
        </svg>
      )}

      {variant === "business-automation" && (
        <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
          <rect width="420" height="260" rx="12" fill="#0B1220" />
          {/* Connected workflow pipeline */}
          <rect x="28" y="44" width="102" height="54" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="79" y="68" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Triggers</text>
          <text x="79" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9">CRM / Intake</text>

          <rect x="159" y="44" width="102" height="54" rx="8" fill="#14243B" stroke="#21C5E8" strokeWidth="1.8" />
          <text x="210" y="68" textAnchor="middle" fill="#21C5E8" fontSize="11" fontWeight="600">Orchestrator</text>
          <text x="210" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9">Rules &amp; Approvals</text>

          <rect x="290" y="44" width="102" height="54" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="341" y="68" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Sync &amp; ERP</text>
          <text x="341" y="84" textAnchor="middle" fill="#94A3B8" fontSize="9">Data Integrity</text>

          <path d="M130 71 H159" stroke="#21C5E8" strokeWidth="2" />
          <path d="M261 71 H290" stroke="#21C5E8" strokeWidth="2" />

          <rect x="86" y="150" width="116" height="54" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.5" />
          <text x="144" y="174" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">HR &amp; Sales Ops</text>
          <text x="144" y="190" textAnchor="middle" fill="#94A3B8" fontSize="9">Workflow Routing</text>

          <rect x="224" y="150" width="116" height="54" rx="8" fill="#14243B" stroke="#21C5E8" strokeWidth="1.5" />
          <text x="282" y="174" textAnchor="middle" fill="#21C5E8" fontSize="11" fontWeight="600">Notifications</text>
          <text x="282" y="190" textAnchor="middle" fill="#94A3B8" fontSize="9">Scheduled Reports</text>

          <path d="M210 98 V124 H144 V150" stroke="#2878E5" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M210 98 V124 H282 V150" stroke="#21C5E8" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="210" y="238" textAnchor="middle" fill="#94A3B8" fontSize="10">Connected Process &amp; Approval Automation</text>
        </svg>
      )}

      {variant === "ai-agent-workflows" && (
        <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
          <rect width="420" height="260" rx="12" fill="#0B1220" />
          <g stroke="#2878E5" strokeOpacity="0.45" strokeWidth="1.5">
            {[60, 130, 200].map((y1) =>
              [55, 110, 165, 220].map((y2) => (
                <line key={`l1-${y1}-${y2}`} x1="78" y1={y1} x2="210" y2={y2} />
              ))
            )}
            {[55, 110, 165, 220].map((y1) =>
              [90, 170].map((y2) => (
                <line key={`l2-${y1}-${y2}`} x1="210" y1={y1} x2="342" y2={y2} />
              ))
            )}
          </g>
          {[60, 130, 200].map((cy) => (
            <circle key={`n1-${cy}`} cx="78" cy={cy} r="13" fill="#14243B" stroke="#2878E5" strokeWidth="2" />
          ))}
          {[55, 110, 165, 220].map((cy) => (
            <circle key={`n2-${cy}`} cx="210" cy={cy} r="14" fill="#14243B" stroke="#21C5E8" strokeWidth="2" />
          ))}
          {[90, 170].map((cy) => (
            <circle key={`n3-${cy}`} cx="342" cy={cy} r="16" fill="#2878E5" fillOpacity="0.25" stroke="#21C5E8" strokeWidth="2.2" />
          ))}
          <text x="78" y="244" textAnchor="middle" fill="#94A3B8" fontSize="10">RAG &amp; Docs</text>
          <text x="210" y="244" textAnchor="middle" fill="#94A3B8" fontSize="10">Multi-Agent Orchestration</text>
          <text x="342" y="244" textAnchor="middle" fill="#21C5E8" fontSize="10">Decisions &amp; Actions</text>
        </svg>
      )}

      {variant === "cloud-custom-software" && (
        <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
          <rect width="420" height="260" rx="12" fill="#0B1220" />
          <rect x="36" y="42" width="110" height="58" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="91" y="68" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">SaaS &amp; Portals</text>
          <text x="91" y="85" textAnchor="middle" fill="#94A3B8" fontSize="9">Client Layer</text>

          <rect x="156" y="102" width="108" height="58" rx="8" fill="#14243B" stroke="#21C5E8" strokeWidth="1.8" />
          <text x="210" y="128" textAnchor="middle" fill="#21C5E8" fontSize="11" fontWeight="600">Backend APIs</text>
          <text x="210" y="145" textAnchor="middle" fill="#94A3B8" fontSize="9">Business Logic</text>

          <rect x="274" y="42" width="110" height="58" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="329" y="68" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Cloud Apps</text>
          <text x="329" y="85" textAnchor="middle" fill="#94A3B8" fontSize="9">Modernisation</text>

          <rect x="156" y="182" width="108" height="46" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="210" y="209" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Database Tier</text>

          <path d="M146 71 H182 V102" stroke="#21C5E8" strokeWidth="1.6" strokeDasharray="4 3" />
          <path d="M274 71 H238 V102" stroke="#21C5E8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="210" y1="160" x2="210" y2="182" stroke="#2878E5" strokeWidth="2" />
        </svg>
      )}

      {variant === "autonomous-infrastructure" && (
        <svg viewBox="0 0 420 260" className="h-auto w-full" fill="none">
          <rect width="420" height="260" rx="12" fill="#0B1220" />
          {/* IaC + CI/CD + Containers + Observability */}
          <rect x="34" y="34" width="352" height="44" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.5" />
          <text x="210" y="54" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">CI/CD &amp; Infrastructure as Code (IaC)</text>
          <text x="210" y="69" textAnchor="middle" fill="#21C5E8" fontSize="9">Automated Provisioning • Version-Controlled Releases</text>

          <rect x="34" y="96" width="108" height="72" rx="8" fill="#14243B" stroke="#21C5E8" strokeWidth="1.6" />
          <text x="88" y="128" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Containers</text>
          <text x="88" y="145" textAnchor="middle" fill="#94A3B8" fontSize="9">Orchestration</text>

          <rect x="156" y="96" width="108" height="72" rx="8" fill="#14243B" stroke="#2878E5" strokeWidth="1.6" />
          <text x="210" y="128" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Auto-Scaling</text>
          <text x="210" y="145" textAnchor="middle" fill="#94A3B8" fontSize="9">Optimised Compute</text>

          <rect x="278" y="96" width="108" height="72" rx="8" fill="#14243B" stroke="#21C5E8" strokeWidth="1.6" />
          <text x="332" y="128" textAnchor="middle" fill="#F4F7FB" fontSize="11" fontWeight="600">Resilience</text>
          <text x="332" y="145" textAnchor="middle" fill="#94A3B8" fontSize="9">Security Controls</text>

          <rect x="34" y="186" width="352" height="44" rx="8" fill="#0D182B" stroke="#21C5E8" strokeOpacity="0.6" strokeWidth="1.5" />
          <polyline
            points="54,214 96,214 114,200 132,220 152,208 176,208 198,196 220,214 260,214"
            stroke="#21C5E8"
            strokeWidth="2"
            fill="none"
          />
          <text x="322" y="212" textAnchor="middle" fill="#94A3B8" fontSize="10">Observability</text>
        </svg>
      )}
    </div>
  );
}
