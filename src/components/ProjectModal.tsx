import { useEffect } from 'react';
import { X, ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111318]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E4E4E7]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7]">
          <div className="flex items-center gap-2 text-xs text-[#525866] truncate">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate">{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#111318] hover:bg-[#F3F4F6] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111318]"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#525866]">{project.subtitle}</p>
          </div>

          <ProjectVisual project={project} aspectClass="aspect-[16/10]" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y border-[#E4E4E7]">
            <div>
              <p className="text-xs font-medium text-[#6B7280] mb-1">Peran</p>
              <p className="text-sm font-medium text-[#111318]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#6B7280] mb-1">Klien / Konteks</p>
              <p className="text-sm font-medium text-[#111318]">{project.client}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#6B7280] mb-1">Teknologi Utama</p>
              <p className="text-sm font-medium text-[#111318]">{project.stack.join(' · ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#111318]">Tantangan</h3>
              <p className="text-[15px] leading-relaxed text-[#454A54]">{project.challenge}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-[#111318]">Solusi Teknis</h3>
              <p className="text-[15px] leading-relaxed text-[#454A54]">{project.solution}</p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#F4F6FA] border border-[#E4E4E7]">
            <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">Hasil Utama</p>
            <p className="text-[15px] font-medium text-[#111318] leading-relaxed">
              {project.outcome}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                Kunjungi Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111318] border border-[#D4D8E1] hover:bg-[#F4F6FA] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <Github className="w-4 h-4" />
                Kode Sumber
              </a>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#525866] hover:text-[#111318] transition-colors whitespace-nowrap"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
