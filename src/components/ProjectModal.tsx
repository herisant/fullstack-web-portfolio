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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14161B]/55 dark:bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto deck-panel rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-[#EFF1F4]/95 dark:bg-[#191B20]/95 backdrop-blur-sm border-b border-[#C5CBD4] dark:border-[#30343D]">
          <div className="flex items-center gap-2.5 text-xs font-mono text-[#5B616E] dark:text-[#9AA0AC] truncate">
            <span className="led-orange shrink-0" aria-hidden="true" />
            <span className="text-[#14161B] dark:text-[#F1F2F4] font-semibold">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate font-sans">{project.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[6px] synth-key shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div className="space-y-2">
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4]"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#434854] dark:text-[#B0B5C0]">{project.subtitle}</p>
          </div>

          <div className="rounded-lg overflow-hidden border border-[#C5CBD4] dark:border-[#343841] bg-[#DCE0E6] dark:bg-[#121316]">
            <ProjectVisual project={project} aspectClass="aspect-[16/10]" className="border-b-0" />
          </div>

          <div className="deck-well rounded-lg p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] mb-1">Peran</p>
              <p className="text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] mb-1">
                Klien / Konteks
              </p>
              <p className="text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4]">
                {project.client}
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] mb-1">
                Teknologi Utama
              </p>
              <p className="text-sm font-medium text-[#2E333E] dark:text-[#D2D6DE]">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#14161B] dark:text-[#F1F2F4]">
                01. Tantangan
              </h3>
              <p className="text-[15px] leading-relaxed text-[#434854] dark:text-[#B0B5C0]">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-[#14161B] dark:text-[#F1F2F4]">
                02. Solusi Teknis
              </h3>
              <p className="text-[15px] leading-relaxed text-[#434854] dark:text-[#B0B5C0]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-lg bg-[#FFF1EA] dark:bg-[#231914] border border-[#FF5E1A]/45">
            <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF8A57] mb-1.5">
              Hasil Utama
            </p>
            <p className="text-[15px] font-semibold text-[#14161B] dark:text-[#F1F2F4] leading-relaxed">
              {project.outcome}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#C5CBD4] dark:border-[#2E323B]">
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-[6px] synth-key-orange whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
              >
                Kunjungi Demo
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-[6px] synth-key whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
              >
                <Github className="w-4 h-4" />
                Kode Sumber
              </a>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 px-4 py-2 text-sm font-medium text-[#434854] dark:text-[#B0B5C0] hover:text-[#14161B] dark:hover:text-[#F1F2F4] transition-colors whitespace-nowrap"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
