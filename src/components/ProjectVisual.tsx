import { useState } from 'react';
import { Code2 } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
  aspectClass?: string;
}

function GatewayDiagram({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full bg-[#121418] text-[#F1F2F4] flex flex-col justify-between p-6 md:p-7 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram arsitektur layanan ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#9AA0AC]">
        <span>Arsitektur Webhook</span>
        <span className="tabular-nums text-[#FF7A40]">HMAC-SHA256</span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid-gateway" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1E2026" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="170" fill="url(#grid-gateway)" />

        <path d="M96 42 H152" stroke="#FF5E1A" strokeWidth="2" />
        <path d="M96 85 H152" stroke="#B0B5C0" strokeWidth="1.5" />
        <path d="M96 128 H152" stroke="#525763" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M256 85 H310" stroke="#FF5E1A" strokeWidth="2" />
        <path d="M204 116 V138 H310" stroke="#525763" strokeWidth="1.5" />

        <rect x="12" y="24" width="84" height="36" rx="4" fill="#1D2026" stroke="#3E434E" strokeWidth="1.5" />
        <text x="54" y="46" textAnchor="middle" fill="#F1F2F4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Pay In
        </text>

        <rect x="12" y="67" width="84" height="36" rx="4" fill="#1D2026" stroke="#3E434E" strokeWidth="1.5" />
        <text x="54" y="89" textAnchor="middle" fill="#F1F2F4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Callback
        </text>

        <rect x="12" y="110" width="84" height="36" rx="4" fill="#181A1F" stroke="#32363F" strokeWidth="1.5" />
        <text x="54" y="132" textAnchor="middle" fill="#9AA0AC" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Retry Q
        </text>

        <rect x="152" y="46" width="104" height="70" rx="6" fill="#2A1C16" stroke="#FF5E1A" strokeWidth="2" />
        <circle cx="164" cy="58" r="3" fill="#FF6B2B" />
        <text x="204" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Archivo, sans-serif">
          ArusKas
        </text>
        <text x="204" y="98" textAnchor="middle" fill="#FF9A6E" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Idempotent
        </text>

        <rect x="310" y="62" width="98" height="46" rx="4" fill="#1D2026" stroke="#3E434E" strokeWidth="1.5" />
        <text x="359" y="89" textAnchor="middle" fill="#F1F2F4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          PostgreSQL
        </text>

        <rect x="310" y="120" width="98" height="36" rx="4" fill="#181A1F" stroke="#32363F" strokeWidth="1.5" />
        <text x="359" y="142" textAnchor="middle" fill="#9AA0AC" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Audit Log
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#9AA0AC] pt-3 border-t border-[#262932]">
        <span>Go · Redis Queue</span>
        <span className="font-mono tabular-nums text-[#F1F2F4]">99,98% Delivery</span>
      </div>
    </div>
  );
}

function RealtimeDiagram({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full bg-[#EFF1F4] dark:bg-[#14161A] text-[#14161B] dark:text-[#F1F2F4] flex flex-col justify-between p-6 md:p-7 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram sinkronisasi real-time ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#5B616E] dark:text-[#8C929E]">
        <span>Sinkronisasi CRDT</span>
        <span className="tabular-nums font-medium text-[#14161B] dark:text-[#F1F2F4]">
          WebSocket
        </span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid-sync-light" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="170" fill="url(#grid-sync-light)" />

        {/* Client A */}
        <rect x="20" y="18" width="170" height="134" rx="6" className="fill-white dark:fill-[#1D2026] stroke-[#BFC6D1] dark:stroke-[#3E434E]" strokeWidth="1.5" />
        <rect x="36" y="36" width="84" height="8" rx="2" className="fill-[#14161B] dark:fill-[#F1F2F4]" />
        <rect x="36" y="56" width="136" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="36" y="70" width="122" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="36" y="92" width="136" height="8" rx="2" fill="#FF5E1A" fillOpacity="0.32" />
        <rect x="36" y="108" width="96" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="36" y="128" width="54" height="14" rx="3" className="fill-[#FFF0E8] dark:fill-[#2A1C16]" stroke="#FF5E1A" />
        <text x="63" y="138" textAnchor="middle" className="fill-[#C93E00] dark:fill-[#FF9A6E]" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien A
        </text>

        <path d="M192 68 H228" stroke="#FF5E1A" strokeWidth="2" />
        <path d="M228 102 H192" className="stroke-[#5B616E] dark:stroke-[#8C929E]" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="200" y="75" width="20" height="20" rx="4" fill="#FF5E1A" />
        <path d="M206 85 H214 M210 81 V89" stroke="#111214" strokeWidth="2" />

        {/* Client B */}
        <rect x="230" y="18" width="170" height="134" rx="6" className="fill-white dark:fill-[#1D2026] stroke-[#BFC6D1] dark:stroke-[#3E434E]" strokeWidth="1.5" />
        <rect x="246" y="36" width="96" height="8" rx="2" className="fill-[#14161B] dark:fill-[#F1F2F4]" />
        <rect x="246" y="56" width="136" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="246" y="70" width="110" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="246" y="92" width="136" height="8" rx="2" fill="#FF5E1A" fillOpacity="0.32" />
        <rect x="246" y="108" width="118" height="6" rx="2" className="fill-[#CFD5DF] dark:fill-[#3B404C]" />
        <rect x="246" y="128" width="54" height="14" rx="3" className="fill-[#E6E8EC] dark:fill-[#252830] stroke-[#9BA3B0] dark:stroke-[#525763]" />
        <text x="273" y="138" textAnchor="middle" className="fill-[#2E333E] dark:fill-[#D2D6DE]" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien B
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#5B616E] dark:text-[#9AA0AC] pt-3 border-t border-[#D2D7E0] dark:border-[#262932]">
        <span>Node.js · IndexedDB</span>
        <span className="font-mono tabular-nums font-medium text-[#C93E00] dark:text-[#FF7A40]">
          &lt; 90ms Latency
        </span>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);

  if (project.diagramType === 'gateway') {
    return (
      <div className={`w-full ${aspectClass} overflow-hidden bg-[#121418] border-b border-[#C5CBD4] dark:border-[#30343D] ${className}`}>
        <GatewayDiagram title={project.title} />
      </div>
    );
  }

  if (project.diagramType === 'realtime') {
    return (
      <div className={`w-full ${aspectClass} overflow-hidden bg-[#EFF1F4] dark:bg-[#14161A] border-b border-[#C5CBD4] dark:border-[#30343D] ${className}`}>
        <RealtimeDiagram title={project.title} />
      </div>
    );
  }

  if (!project.image || failed) {
    return (
      <div
        className={`w-full ${aspectClass} overflow-hidden bg-[#DCE0E6] dark:bg-[#121316] border-b border-[#C5CBD4] dark:border-[#30343D] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Code2 className="w-8 h-8 text-[#C93E00] dark:text-[#FF5E1A] mb-3" />
        <p className="font-display text-lg font-bold text-[#14161B] dark:text-[#F1F2F4]">
          {project.title}
        </p>
        <p className="text-xs text-[#5B616E] dark:text-[#9AA0AC] mt-1">{project.subtitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#DCE0E6] dark:bg-[#121316] border-b border-[#C5CBD4] dark:border-[#30343D] ${className}`}>
      <img
        src={project.image}
        alt={project.imageAlt ?? `Pratinjau proyek ${project.title}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover dark:brightness-[0.88] dark:contrast-[1.05] transition-all duration-300 ease-out group-hover:scale-[1.03] dark:group-hover:brightness-100"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 dark:from-[#16171A]/35 via-transparent to-transparent" />
    </div>
  );
}
