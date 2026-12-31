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
      className="relative w-full h-full bg-[#111111] text-[#F4F4F0] flex flex-col justify-between p-6 md:p-8 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram arsitektur layanan ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#A3A3A3]">
        <span>Arsitektur Webhook</span>
        <span className="tabular-nums text-[#CCFF00]">HMAC-SHA256</span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connection lines */}
        <path d="M96 42 H152" stroke="#CCFF00" strokeWidth="2" />
        <path d="M96 85 H152" stroke="#F4F4F0" strokeWidth="2" />
        <path d="M96 128 H152" stroke="#737373" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M256 85 H310" stroke="#CCFF00" strokeWidth="2" />
        <path d="M204 116 V138 H310" stroke="#737373" strokeWidth="2" />

        {/* Left nodes */}
        <rect x="12" y="24" width="84" height="36" fill="#1C1C1C" stroke="#F4F4F0" strokeWidth="1.5" />
        <text x="54" y="46" textAnchor="middle" fill="#F4F4F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Pay In
        </text>

        <rect x="12" y="67" width="84" height="36" fill="#1C1C1C" stroke="#F4F4F0" strokeWidth="1.5" />
        <text x="54" y="89" textAnchor="middle" fill="#F4F4F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Callback
        </text>

        <rect x="12" y="110" width="84" height="36" fill="#1C1C1C" stroke="#737373" strokeWidth="1.5" />
        <text x="54" y="132" textAnchor="middle" fill="#D4D4D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Retry Q
        </text>

        {/* Center gateway */}
        <rect x="152" y="46" width="104" height="70" fill="#CCFF00" stroke="#F4F4F0" strokeWidth="2" />
        <text x="204" y="76" textAnchor="middle" fill="#111111" fontSize="12" fontWeight="700" fontFamily="Syne, sans-serif">
          ArusKas
        </text>
        <text x="204" y="95" textAnchor="middle" fill="#111111" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Idempotent
        </text>

        {/* Right nodes */}
        <rect x="310" y="62" width="98" height="46" fill="#1C1C1C" stroke="#F4F4F0" strokeWidth="1.5" />
        <text x="359" y="89" textAnchor="middle" fill="#F4F4F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
          PostgreSQL
        </text>

        <rect x="310" y="120" width="98" height="36" fill="#1C1C1C" stroke="#737373" strokeWidth="1.5" />
        <text x="359" y="142" textAnchor="middle" fill="#D4D4D4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Audit Log
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#D4D4D4] pt-3 border-t border-white/20">
        <span>Go · Redis Queue</span>
        <span className="font-mono tabular-nums text-[#CCFF00]">99,98% Delivery</span>
      </div>
    </div>
  );
}

function RealtimeDiagram({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full bg-[#F4F4F0] text-[#111111] flex flex-col justify-between p-6 md:p-8 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram sinkronisasi real-time ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#444444]">
        <span>Sinkronisasi CRDT</span>
        <span className="tabular-nums font-semibold text-[#111111]">WebSocket</span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Client A */}
        <rect x="20" y="18" width="170" height="134" fill="#111111" transform="translate(4, 4)" />
        <rect x="20" y="18" width="170" height="134" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <rect x="36" y="36" width="84" height="8" fill="#111111" />
        <rect x="36" y="56" width="136" height="6" fill="#D4D4D4" />
        <rect x="36" y="70" width="122" height="6" fill="#D4D4D4" />
        <rect x="36" y="90" width="136" height="10" fill="#CCFF00" />
        <rect x="36" y="108" width="96" height="6" fill="#D4D4D4" />
        <rect x="36" y="126" width="54" height="14" fill="#111111" />
        <text x="63" y="136" textAnchor="middle" fill="#CCFF00" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien A
        </text>

        <path d="M194 68 H226" stroke="#111111" strokeWidth="2" />
        <path d="M226 102 H194" stroke="#111111" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="200" y="75" width="20" height="20" fill="#CCFF00" stroke="#111111" strokeWidth="2" />
        <path d="M206 85 H214 M210 81 V89" stroke="#111111" strokeWidth="2" />

        {/* Client B */}
        <rect x="230" y="18" width="170" height="134" fill="#111111" transform="translate(4, 4)" />
        <rect x="230" y="18" width="170" height="134" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
        <rect x="246" y="36" width="96" height="8" fill="#111111" />
        <rect x="246" y="56" width="136" height="6" fill="#D4D4D4" />
        <rect x="246" y="70" width="110" height="6" fill="#D4D4D4" />
        <rect x="246" y="90" width="136" height="10" fill="#CCFF00" />
        <rect x="246" y="108" width="118" height="6" fill="#D4D4D4" />
        <rect x="246" y="126" width="54" height="14" fill="#F4F4F0" stroke="#111111" strokeWidth="1.5" />
        <text x="273" y="136" textAnchor="middle" fill="#111111" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien B
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#444444] pt-3 border-t-2 border-[#111111]">
        <span>Node.js · IndexedDB</span>
        <span className="font-mono tabular-nums font-semibold text-[#111111]">&lt; 90ms Latency</span>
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
      <div className={`w-full ${aspectClass} overflow-hidden bg-[#111111] border-b-2 border-[#111111] ${className}`}>
        <GatewayDiagram title={project.title} />
      </div>
    );
  }

  if (project.diagramType === 'realtime') {
    return (
      <div className={`w-full ${aspectClass} overflow-hidden bg-[#F4F4F0] border-b-2 border-[#111111] ${className}`}>
        <RealtimeDiagram title={project.title} />
      </div>
    );
  }

  if (!project.image || failed) {
    return (
      <div
        className={`w-full ${aspectClass} overflow-hidden bg-[#E9E9E2] border-b-2 border-[#111111] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Code2 className="w-8 h-8 text-[#111111] mb-3" />
        <p className="font-display text-lg font-bold text-[#111111]">{project.title}</p>
        <p className="text-xs text-[#444444] mt-1">{project.subtitle}</p>
      </div>
    );
  }

  return (
    <div className={`w-full ${aspectClass} overflow-hidden bg-[#E9E9E2] border-b-2 border-[#111111] ${className}`}>
      <img
        src={project.image}
        alt={project.imageAlt ?? `Pratinjau proyek ${project.title}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}
