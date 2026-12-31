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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111111]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-2 border-[#111111] brutal-shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#F4F4F0] border-b-2 border-[#111111]">
          <div className="flex items-center gap-2 text-xs font-mono text-[#111111] truncate">
            <span className="font-semibold">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate font-sans text-[#444444]">
              {project.client}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-10 h-10 bg-white border-2 border-[#111111] brutal-btn text-[#111111] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#111111]"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#444444] font-medium">{project.subtitle}</p>
          </div>

          <div className="border-2 border-[#111111] brutal-shadow">
            <ProjectVisual project={project} aspectClass="aspect-[16/10]" className="border-b-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-y-2 border-[#111111]">
            <div>
              <p className="text-xs font-mono text-[#555555] mb-1">Peran</p>
              <p className="text-sm font-bold text-[#111111]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#555555] mb-1">Klien / Konteks</p>
              <p className="text-sm font-bold text-[#111111]">{project.client}</p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#555555] mb-1">Teknologi Utama</p>
              <p className="text-sm font-semibold text-[#111111]">{project.stack.join(' · ')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#111111]">01. Tantangan</h3>
              <p className="text-[15px] leading-relaxed text-[#333333]">{project.challenge}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#111111]">02. Solusi Teknis</h3>
              <p className="text-[15px] leading-relaxed text-[#333333]">{project.solution}</p>
            </div>
          </div>

          <div className="p-5 sm:p-6 bg-[#CCFF00] border-2 border-[#111111] brutal-shadow-sm">
            <p className="text-xs font-mono font-semibold text-[#111111] mb-1.5">Hasil Utama</p>
            <p className="text-[15px] sm:text-base font-bold text-[#111111] leading-relaxed">
              {project.outcome}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#111111] bg-[#CCFF00] border-2 border-[#111111] brutal-btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Kunjungi Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#111111] bg-white border-2 border-[#111111] brutal-btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <Github className="w-4 h-4" />
                Kode Sumber
              </a>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-bold text-[#111111] underline underline-offset-4 hover:bg-[#F4F4F0] transition-colors whitespace-nowrap"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
