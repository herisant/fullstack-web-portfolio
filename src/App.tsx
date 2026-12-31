import { useState, useMemo } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ProjectVisual } from './components/ProjectVisual';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import {
  DEVELOPER_PROFILE,
  KEY_METRICS,
  PRINCIPLES,
  SKILL_GROUPS,
  PROJECTS,
  EXPERIENCES,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';

const CATEGORIES: ProjectCategory[] = ['Semua', 'Fullstack', 'Frontend', 'Backend & API'];

const MARQUEE_ITEMS = [
  'Fullstack Web Development',
  'React & Next.js',
  'TypeScript & Go',
  'PostgreSQL & Redis',
  'Antarmuka Tajam',
  'Bantul, Indonesia',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [portraitImgError, setPortraitImgError] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <div id="beranda" className="min-h-screen bg-[#F4F4F0] text-[#111111]">
      <Navbar />

      <main>
        {/* Asymmetric Neo-Brutalist Hero Bento */}
        <section className="pt-10 pb-14 md:pt-14 md:pb-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 bg-white border-2 border-[#111111] brutal-shadow-lg p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <p className="text-xs sm:text-sm font-mono font-medium text-[#444444]">
                  {DEVELOPER_PROFILE.role} <span aria-hidden="true">·</span>{' '}
                  {DEVELOPER_PROFILE.location}
                </p>

                <div className="space-y-6">
                  <h1 className="text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#111111]">
                    Membangun aplikasi web yang{' '}
                    <span className="inline-block bg-[#CCFF00] px-2 -mx-1 border-2 border-[#111111] leading-[1.05]">
                      cepat
                    </span>
                    , rapi, dan siap bertumbuh.
                  </h1>

                  <p className="text-base sm:text-[17px] leading-relaxed text-[#333333] max-w-[54ch]">
                    Saya merancang dan mengembangkan produk digital dari sisi antarmuka hingga
                    arsitektur server dan database—mengutamakan performa, kejelasan kode, serta
                    pengalaman pengguna yang terasa ringan.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#proyek"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#111111] bg-[#CCFF00] border-2 border-[#111111] brutal-btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    Lihat Proyek
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#kontak"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#111111] bg-white border-2 border-[#111111] brutal-btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <Mail className="w-4 h-4" />
                    Kirim Pesan
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <div className="group w-full min-h-[300px] aspect-[4/3] lg:aspect-auto lg:min-h-[460px] bg-white border-2 border-[#111111] brutal-shadow-lg overflow-hidden transition-transform duration-300 ease-out hover:-translate-x-1 hover:-translate-y-1">
                  {heroImgError ? (
                    <div className="w-full h-full bg-[#CCFF00] flex items-center justify-center p-8 text-center">
                      <p className="font-display text-2xl font-extrabold text-[#111111]">
                        {DEVELOPER_PROFILE.name}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={DEVELOPER_PROFILE.heroImage}
                      alt={DEVELOPER_PROFILE.heroImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Modular 4-Cell Bento Metrics Strip below Hero Split */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 border-2 border-[#111111] brutal-shadow bg-white">
              {KEY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-6 sm:p-7 space-y-1.5 transition-colors duration-150 ${
                    idx === 0
                      ? 'bg-[#CCFF00] border-b-2 lg:border-b-0 border-r-2 border-[#111111]'
                      : idx === 1
                        ? 'bg-white border-b-2 lg:border-b-0 lg:border-r-2 border-[#111111] hover:bg-[#F9F9F6]'
                        : idx === 2
                          ? 'bg-white border-r-2 border-[#111111] hover:bg-[#F9F9F6]'
                          : 'bg-white hover:bg-[#F9F9F6]'
                  }`}
                >
                  <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#333333]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stark Editorial Marquee Ribbon */}
        <div
          className="marquee-wrapper border-y-2 border-[#111111] bg-[#111111] text-[#F4F4F0] py-3.5 overflow-hidden select-none"
          aria-hidden="true"
        >
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-6 px-6 font-display text-sm sm:text-base font-bold tracking-tight whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span className="text-[#CCFF00] font-mono">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Tentang Saya — Asymmetric Bento Grid */}
        <section id="tentang" className="py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="group aspect-square w-full bg-white border-2 border-[#111111] brutal-shadow-lg overflow-hidden">
                  {portraitImgError ? (
                    <div className="w-full h-full bg-[#CCFF00] flex items-center justify-center">
                      <span className="font-display text-4xl font-extrabold text-[#111111]">
                        WHS
                      </span>
                    </div>
                  ) : (
                    <img
                      src={DEVELOPER_PROFILE.portraitImage}
                      alt={DEVELOPER_PROFILE.portraitImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitImgError(true)}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                </div>

                <div className="bg-[#111111] text-[#F4F4F0] border-2 border-[#111111] brutal-shadow p-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono text-[#CCFF00]">Basis Kerja</p>
                    <p className="font-display text-lg font-bold text-white mt-0.5">
                      {DEVELOPER_PROFILE.location}
                    </p>
                  </div>
                  <p className="text-xs font-mono text-[#D4D4D4] text-right">
                    Remote &amp; Hybrid
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="bg-white border-2 border-[#111111] brutal-shadow-lg p-7 sm:p-10 space-y-5">
                  <p className="text-xs font-mono font-semibold text-[#111111]">
                    01. Tentang Saya
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.06] tracking-tight text-[#111111]">
                    Berpikir seperti engineer, peduli seperti desainer produk.
                  </h2>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#333333] max-w-[64ch]">
                    Halo, saya Winda. Selama lebih dari dua belas tahun terakhir, saya membantu
                    startup dan tim produk di Indonesia mengubah kebutuhan bisnis yang kompleks
                    menjadi aplikasi web yang tenang, cepat, dan mudah dipelihara.
                  </p>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#333333] max-w-[64ch]">
                    Latar belakang saya mencakup seluruh siklus pengembangan: mulai dari diskusi
                    kebutuhan, pemodelan skema PostgreSQL, perancangan REST maupun real-time API,
                    hingga penyusunan antarmuka React dan TypeScript yang aksesibel.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {PRINCIPLES.map((principle) => (
                    <div
                      key={principle.index}
                      className="bg-white border-2 border-[#111111] brutal-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:bg-[#CCFF00]"
                    >
                      <span className="font-mono text-sm font-semibold text-[#111111] tabular-nums">
                        {principle.index}
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-display text-base font-bold leading-snug text-[#111111]">
                          {principle.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#333333]">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keahlian & Teknologi — 3-Column Bento Grid */}
        <section id="keahlian" className="py-20 md:py-24 border-t-2 border-[#111111] bg-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-mono font-semibold text-[#111111]">
                  02. Keahlian &amp; Teknologi
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
                  Perangkat utama yang saya gunakan sehari-hari.
                </h2>
              </div>
              <p className="text-sm text-[#444444] max-w-[34ch]">
                Dipilih karena stabilitas produksi, ekosistem kuat, dan kemudahan kolaborasi tim.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.index}
                  className="bg-[#F4F4F0] border-2 border-[#111111] brutal-card p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="inline-block font-mono text-xs font-bold bg-[#CCFF00] text-[#111111] px-2 py-1 border-2 border-[#111111] tabular-nums">
                      {group.index}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#111111]">{group.title}</h3>
                    <p className="text-sm leading-relaxed text-[#333333]">{group.description}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#111111] font-semibold pt-4 border-t-2 border-[#111111]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daftar Proyek — Neo-Brutalist Modular Grid */}
        <section id="proyek" className="py-20 md:py-28 border-t-2 border-[#111111] bg-[#F4F4F0]">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-mono font-semibold text-[#111111]">
                  03. Proyek Pilihan
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
                  Studi kasus dari ide hingga produksi.
                </h2>
                <p className="text-[15px] text-[#333333]">
                  Klik salah satu kartu untuk membaca tantangan teknis, solusi arsitektur, dan
                  hasil akhirnya.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="inline-flex flex-wrap items-center gap-2 self-start lg:self-auto"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 text-xs sm:text-sm font-bold border-2 border-[#111111] whitespace-nowrap shrink-0 brutal-btn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                        isActive
                          ? 'bg-[#CCFF00] text-[#111111]'
                          : 'bg-white text-[#111111] hover:bg-[#F4F4F0]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group bg-white border-2 border-[#111111] brutal-card flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                  >
                    <ProjectVisual project={project} aspectClass="aspect-[4/3]" />

                    <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs font-mono text-[#444444]">
                            <span className="font-semibold text-[#111111]">{project.category}</span>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="tabular-nums">{project.year}</span>
                          </p>
                          <span className="inline-flex items-center justify-center w-9 h-9 border-2 border-[#111111] bg-[#F4F4F0] group-hover:bg-[#CCFF00] transition-colors shrink-0">
                            <ArrowUpRight className="w-4 h-4 text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111111]">
                          {project.title} — {project.subtitle}
                        </h3>

                        <p className="text-[15px] leading-relaxed text-[#333333]">
                          {project.summary}
                        </p>
                      </div>

                      <p className="text-xs font-mono text-[#444444] pt-4 border-t-2 border-[#111111]">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pengalaman Kerja — Structured Swiss Brutalist Timeline */}
        <section id="pengalaman" className="py-20 md:py-24 border-t-2 border-[#111111] bg-white">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono font-semibold text-[#111111]">04. Pengalaman</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
                Perjalanan karier di pengembangan web.
              </h2>
            </div>

            <div className="border-t-2 border-[#111111]">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="py-8 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 border-b-2 border-[#111111] hover:bg-[#F4F4F0] transition-colors duration-150"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-sm font-bold text-[#111111] tabular-nums">
                      {exp.period}
                    </p>
                    <p className="text-xs font-mono text-[#555555]">{exp.location}</p>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-bold text-[#111111] mt-1 inline-block underline decoration-[#CCFF00] decoration-[3px] underline-offset-4">
                        {exp.company}
                      </p>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#333333] max-w-[68ch]">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#333333] leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="font-mono font-bold text-[#111111]" aria-hidden="true">
                            →
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form Kontak */}
        <ContactSection />
      </main>

      <footer className="border-t-2 border-[#111111] bg-[#111111] text-[#F4F4F0] py-10">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#D4D4D4]">
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-[#F4F4F0]">
            <a href="#tentang" className="hover:text-[#CCFF00] transition-colors">
              Tentang
            </a>
            <a href="#proyek" className="hover:text-[#CCFF00] transition-colors">
              Proyek
            </a>
            <a href="#kontak" className="hover:text-[#CCFF00] transition-colors">
              Kontak
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
