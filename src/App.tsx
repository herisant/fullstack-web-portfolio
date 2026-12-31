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
    <div id="beranda" className="min-h-screen bg-[#FAFAFA] text-[#111318]">
      <Navbar />

      <main>
        {/* Split-Screen Hero */}
        <section className="pt-10 pb-16 md:pt-16 md:pb-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-7 py-2">
                <p className="text-sm font-medium text-[#525866]">
                  {DEVELOPER_PROFILE.role} <span aria-hidden="true">·</span>{' '}
                  {DEVELOPER_PROFILE.location}
                </p>

                <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#111318]">
                  Membangun aplikasi web yang cepat, rapi, dan siap bertumbuh.
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#525866] max-w-[54ch]">
                  Saya merancang dan mengembangkan produk digital dari sisi antarmuka hingga
                  arsitektur server dan database—mengutamakan performa, kejelasan kode, serta
                  pengalaman pengguna yang terasa ringan.
                </p>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <a
                    href="#proyek"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    Lihat Proyek
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#kontak"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#111318] hover:text-[#1D4ED8] underline underline-offset-4 decoration-[#D4D8E1] hover:decoration-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    Kirim Pesan
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="w-full h-full min-h-[300px] aspect-[4/3] lg:aspect-auto lg:min-h-[440px] rounded-2xl overflow-hidden bg-[#ECEEF2] border border-[#E4E4E7]">
                  {heroImgError ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#ECEEF2] to-[#DCE2EC] flex items-center justify-center p-8 text-center">
                      <p className="font-display text-2xl font-semibold text-[#111318]">
                        {DEVELOPER_PROFILE.name}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={DEVELOPER_PROFILE.heroImage}
                      alt={DEVELOPER_PROFILE.heroImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Full-width Metrics Strip below Hero Split */}
            <div className="mt-14 pt-8 border-t border-[#E4E4E7] grid grid-cols-2 lg:grid-cols-4 gap-8">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111318] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-sm text-[#525866]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tentang Saya */}
        <section id="tentang" className="py-20 md:py-28 border-t border-[#E4E4E7] bg-white">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <div className="aspect-square max-w-md w-full rounded-2xl overflow-hidden bg-[#ECEEF2] border border-[#E4E4E7]">
                  {portraitImgError ? (
                    <div className="w-full h-full bg-[#ECEEF2] flex items-center justify-center">
                      <span className="font-display text-3xl font-semibold text-[#525866]">WHS</span>
                    </div>
                  ) : (
                    <img
                      src={DEVELOPER_PROFILE.portraitImage}
                      alt={DEVELOPER_PROFILE.portraitImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="text-sm font-medium text-[#1D4ED8]">Tentang Saya</p>
                  <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
                    Berpikir seperti engineer, peduli seperti desainer produk.
                  </h2>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#454A54] max-w-[64ch]">
                    Halo, saya Winda. Selama lebih dari dua belas tahun terakhir, saya membantu
                    startup dan tim produk di Indonesia mengubah kebutuhan bisnis yang kompleks
                    menjadi aplikasi web yang tenang, cepat, dan mudah dipelihara.
                  </p>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#454A54] max-w-[64ch]">
                    Latar belakang saya mencakup seluruh siklus pengembangan: mulai dari diskusi
                    kebutuhan, pemodelan skema PostgreSQL, perancangan REST maupun real-time API,
                    hingga penyusunan antarmuka React dan TypeScript yang aksesibel.
                  </p>
                </div>

                <div className="pt-4 divide-y divide-[#E4E4E7] border-t border-[#E4E4E7]">
                  {PRINCIPLES.map((principle) => (
                    <div
                      key={principle.index}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                    >
                      <p className="sm:col-span-5 font-display text-base font-semibold text-[#111318]">
                        <span className="font-mono text-sm font-normal text-[#1D4ED8] mr-2 tabular-nums">
                          {principle.index}
                        </span>
                        {principle.title}
                      </p>
                      <p className="sm:col-span-7 text-[15px] leading-relaxed text-[#525866]">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keahlian & Teknologi */}
        <section id="keahlian" className="py-20 md:py-24 border-t border-[#E4E4E7] bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#1D4ED8]">Keahlian &amp; Teknologi</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
                Perangkat utama yang saya gunakan sehari-hari.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pt-6 border-t border-[#E4E4E7]">
              {SKILL_GROUPS.map((group) => (
                <div key={group.index} className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#111318]">
                      <span className="font-mono text-sm font-normal text-[#6B7280] mr-2 tabular-nums">
                        {group.index}
                      </span>
                      {group.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525866]">{group.description}</p>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#111318] font-medium pt-2 border-t border-[#E4E4E7]/80">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daftar Proyek */}
        <section id="proyek" className="py-20 md:py-28 border-t border-[#E4E4E7] bg-white">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl space-y-3">
                <p className="text-sm font-medium text-[#1D4ED8]">Proyek Pilihan</p>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
                  Studi kasus dari ide hingga produksi.
                </h2>
                <p className="text-[15px] text-[#525866]">
                  Klik salah satu proyek untuk membaca tantangan teknis, solusi arsitektur, dan
                  hasil akhirnya.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F4F6] rounded-lg self-start md:self-auto"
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
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isActive
                          ? 'bg-white text-[#111318] shadow-xs'
                          : 'text-[#525866] hover:text-[#111318]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              {filteredProjects.map((project) => (
                <article key={project.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left flex flex-col h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                  >
                    <ProjectVisual project={project} aspectClass="aspect-[4/3]" />

                    <div className="pt-5 flex flex-col flex-1 justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs text-[#6B7280]">
                            <span>{project.category}</span>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">{project.year}</span>
                          </p>
                          <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#1D4ED8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 shrink-0" />
                        </div>

                        <h3 className="text-xl font-semibold tracking-tight text-[#111318] group-hover:text-[#1D4ED8] transition-colors">
                          {project.title} — {project.subtitle}
                        </h3>

                        <p className="text-[15px] leading-relaxed text-[#525866]">
                          {project.summary}
                        </p>
                      </div>

                      <p className="text-xs text-[#6B7280] pt-3 border-t border-[#E4E4E7]">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pengalaman Kerja */}
        <section id="pengalaman" className="py-20 md:py-24 border-t border-[#E4E4E7] bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#1D4ED8]">Pengalaman</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
                Perjalanan karier di pengembangan web.
              </h2>
            </div>

            <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <p className="font-mono text-sm text-[#111318] tabular-nums">{exp.period}</p>
                    <p className="text-xs text-[#6B7280]">{exp.location}</p>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold text-[#111318]">{exp.role}</h3>
                      <p className="text-sm font-medium text-[#1D4ED8] mt-0.5">{exp.company}</p>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#454A54] max-w-[68ch]">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#525866] leading-relaxed flex items-start gap-2.5"
                        >
                          <span className="text-[#1D4ED8] mt-[3px]" aria-hidden="true">
                            —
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

      <footer className="border-t border-[#E4E4E7] bg-white py-10">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#525866]">
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#525866]">
            <a href="#tentang" className="hover:text-[#111318] transition-colors">
              Tentang
            </a>
            <a href="#proyek" className="hover:text-[#111318] transition-colors">
              Proyek
            </a>
            <a href="#kontak" className="hover:text-[#111318] transition-colors">
              Kontak
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
