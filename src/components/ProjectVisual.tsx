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
      className="relative w-full h-full bg-[#111318] text-white flex flex-col justify-between p-6 md:p-8 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram arsitektur layanan ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#A1A7B3]">
        <span>Arsitektur Webhook</span>
        <span className="tabular-nums">HMAC-SHA256</span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connection lines */}
        <path d="M96 42 H152" stroke="#3B82F6" strokeWidth="1.5" />
        <path d="M96 85 H152" stroke="#60A5FA" strokeWidth="1.5" />
        <path d="M96 128 H152" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M256 85 H310" stroke="#3B82F6" strokeWidth="1.5" />
        <path d="M204 114 V138 H310" stroke="#4B5563" strokeWidth="1.5" />

        {/* Left nodes */}
        <rect x="12" y="24" width="84" height="36" rx="6" fill="#1A1F29" stroke="#2D3545" />
        <text x="54" y="46" textAnchor="middle" fill="#E5E7EB" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Pay In
        </text>

        <rect x="12" y="67" width="84" height="36" rx="6" fill="#1A1F29" stroke="#2D3545" />
        <text x="54" y="89" textAnchor="middle" fill="#E5E7EB" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Callback
        </text>

        <rect x="12" y="110" width="84" height="36" rx="6" fill="#1A1F29" stroke="#2D3545" />
        <text x="54" y="132" textAnchor="middle" fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Retry Q
        </text>

        {/* Center gateway */}
        <rect x="152" y="46" width="104" height="70" rx="8" fill="#1D4ED8" fillOpacity="0.18" stroke="#3B82F6" strokeWidth="1.5" />
        <text x="204" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          ArusKas
        </text>
        <text x="204" y="95" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Idempotent
        </text>

        {/* Right nodes */}
        <rect x="310" y="62" width="98" height="46" rx="6" fill="#1A1F29" stroke="#2D3545" />
        <text x="359" y="89" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace">
          PostgreSQL
        </text>

        <rect x="310" y="120" width="98" height="36" rx="6" fill="#1A1F29" stroke="#2D3545" />
        <text x="359" y="142" textAnchor="middle" fill="#9CA3AF" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Audit Log
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#A1A7B3] pt-3 border-t border-white/10">
        <span>Go · Redis Queue</span>
        <span className="font-mono tabular-nums text-white/90">99,98% Delivery</span>
      </div>
    </div>
  );
}

function RealtimeDiagram({ title }: { title: string }) {
  return (
    <div
      className="relative w-full h-full bg-[#F1F3F6] text-[#111318] flex flex-col justify-between p-6 md:p-8 overflow-hidden select-none"
      role="img"
      aria-label={`Diagram sinkronisasi real-time ${title}`}
    >
      <div className="flex items-center justify-between text-xs font-mono text-[#525866]">
        <span>Sinkronisasi CRDT</span>
        <span className="tabular-nums">WebSocket</span>
      </div>

      <svg
        viewBox="0 0 420 170"
        className="w-full h-auto my-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="20" y="18" width="170" height="134" rx="8" fill="#FFFFFF" stroke="#D4D8E1" />
        <rect x="36" y="36" width="84" height="8" rx="4" fill="#111318" />
        <rect x="36" y="56" width="136" height="6" rx="3" fill="#CBD5E1" />
        <rect x="36" y="70" width="122" height="6" rx="3" fill="#CBD5E1" />
        <rect x="36" y="92" width="136" height="6" rx="3" fill="#1D4ED8" fillOpacity="0.25" />
        <rect x="36" y="106" width="96" height="6" rx="3" fill="#CBD5E1" />
        <rect x="36" y="128" width="52" height="10" rx="4" fill="#EEF2FF" />
        <text x="62" y="136" textAnchor="middle" fill="#1D4ED8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien A
        </text>

        <path d="M196 68 H224" stroke="#1D4ED8" strokeWidth="1.5" />
        <path d="M224 102 H196" stroke="#111318" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="210" cy="85" r="9" fill="#1D4ED8" />
        <path d="M206 85 H214 M210 81 V89" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

        <rect x="230" y="18" width="170" height="134" rx="8" fill="#FFFFFF" stroke="#D4D8E1" />
        <rect x="246" y="36" width="96" height="8" rx="4" fill="#111318" />
        <rect x="246" y="56" width="136" height="6" rx="3" fill="#CBD5E1" />
        <rect x="246" y="70" width="110" height="6" rx="3" fill="#CBD5E1" />
        <rect x="246" y="92" width="136" height="6" rx="3" fill="#1D4ED8" fillOpacity="0.25" />
        <rect x="246" y="106" width="118" height="6" rx="3" fill="#CBD5E1" />
        <rect x="246" y="128" width="52" height="10" rx="4" fill="#F1F5F9" />
        <text x="272" y="136" textAnchor="middle" fill="#334155" fontSize="8" fontFamily="JetBrains Mono, monospace">
          Klien B
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-[#525866] pt-3 border-t border-[#D4D8E1]">
        <span>Node.js · IndexedDB</span>
        <span className="font-mono tabular-nums text-[#111318]">&lt; 90ms Latency</span>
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
      <div className={`w-full ${aspectClass} overflow-hidden rounded-xl bg-[#111318] ${className}`}>
        <GatewayDiagram title={project.title} />
      </div>
    );
  }

  if (project.diagramType === 'realtime') {
    return (
      <div className={`w-full ${aspectClass} overflow-hidden rounded-xl bg-[#F1F3F6] ${className}`}>
        <RealtimeDiagram title={project.title} />
      </div>
    );
  }

  if (!project.image || failed) {
    return (
      <div
        className={`w-full ${aspectClass} overflow-hidden rounded-xl bg-gradient-to-br from-[#ECEEF2] to-[#DFE3EB] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Code2 className="w-8 h-8 text-[#525866] mb-3" />
        <p className="font-display text-lg font-semibold text-[#111318]">{project.title}</p>
        <p className="text-xs text-[#525866] mt-1">{project.subtitle}</p>
      </div>
    );
  }

  return (
    <div className={`w-full ${aspectClass} overflow-hidden rounded-xl bg-[#ECEEF2] ${className}`}>
      <img
        src={project.image}
        alt={project.imageAlt ?? `Pratinjau proyek ${project.title}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
