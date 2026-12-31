import { useState, useMemo } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ThemeSwitch } from './components/ThemeSwitch';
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
const METRIC_LEVELS = [5, 4, 5, 3];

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
    <div
      id="beranda"
      className="min-h-screen bg-[#E6E8EC] dark:bg-[#141518] text-[#14161B] dark:text-[#F1F2F4]"
    >
      <Navbar />

      <main>
        {/* Split-Screen Cockpit Deck Hero */}
        <section className="pt-8 pb-14 md:pt-12 md:pb-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 deck-panel rounded-xl p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <span className="deck-bolt absolute top-3.5 left-3.5" aria-hidden="true" />
                <span className="deck-bolt absolute top-3.5 right-3.5" aria-hidden="true" />
                <span className="deck-bolt absolute bottom-3.5 left-3.5" aria-hidden="true" />
                <span className="deck-bolt absolute bottom-3.5 right-3.5" aria-hidden="true" />

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs sm:text-sm font-mono text-[#5B616E] dark:text-[#9AA0AC]">
                    {DEVELOPER_PROFILE.role} <span aria-hidden="true">·</span>{' '}
                    {DEVELOPER_PROFILE.location}
                  </p>
                  <ThemeSwitch />
                </div>

                <div className="space-y-5">
                  <h1 className="text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.03] font-bold tracking-[-0.03em] text-[#14161B] dark:text-[#F1F2F4]">
                    Membangun aplikasi web yang cepat, rapi, dan siap bertumbuh.
                  </h1>

                  <p className="text-base sm:text-[17px] leading-relaxed text-[#434854] dark:text-[#B0B5C0] max-w-[54ch]">
                    Saya merancang dan mengembangkan produk digital dari sisi antarmuka hingga
                    arsitektur server dan database—mengutamakan performa, kejelasan kode, serta
                    pengalaman pengguna yang presisi.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 pb-1">
                  <a
                    href="#proyek"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-[6px] synth-key-orange whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
                  >
                    Lihat Proyek
                    <ArrowDownRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#kontak"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-[6px] synth-key whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
                  >
                    <Mail className="w-4 h-4" />
                    Kirim Pesan
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <div className="group w-full min-h-[300px] aspect-[4/3] lg:aspect-auto lg:min-h-[430px] deck-panel rounded-xl p-3 flex">
                  <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#DCE0E6] dark:bg-[#0F1013] border border-[#C5CBD4] dark:border-[#2C3039]">
                    {heroImgError ? (
                      <div className="w-full h-full bg-[#ECEEF2] dark:bg-[#1C1E23] flex items-center justify-center p-8 text-center">
                        <p className="font-display text-2xl font-bold text-[#14161B] dark:text-[#F1F2F4]">
                          {DEVELOPER_PROFILE.name}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={DEVELOPER_PROFILE.heroImage}
                        alt={DEVELOPER_PROFILE.heroImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="w-full h-full object-cover dark:brightness-[0.86] dark:contrast-[1.06] transition-all duration-500 ease-out group-hover:scale-[1.03] dark:group-hover:brightness-[0.95]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 dark:from-[#121316]/45 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Recessed Instrument Readout Strip */}
            <div className="deck-well rounded-xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
              {KEY_METRICS.map((metric, idx) => {
                const activeBars = METRIC_LEVELS[idx] ?? 4;
                return (
                  <div
                    key={metric.label}
                    className={`p-5 sm:p-6 space-y-2 ${
                      idx === 0
                        ? 'border-b lg:border-b-0 border-r border-[#C4CAD4] dark:border-[#252830]'
                        : idx === 1
                          ? 'border-b lg:border-b-0 lg:border-r border-[#C4CAD4] dark:border-[#252830]'
                          : idx === 2
                            ? 'border-r border-[#C4CAD4] dark:border-[#252830]'
                            : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`font-display text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${
                          idx === 0
                            ? 'text-[#C93E00] dark:text-[#FF7A40]'
                            : 'text-[#14161B] dark:text-[#F1F2F4]'
                        }`}
                      >
                        {metric.value}
                      </p>
                      <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((bar) => (
                          <span
                            key={bar}
                            className={bar < activeBars ? 'tick-on' : 'tick-off'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs font-mono text-[#525866] dark:text-[#8C929E]">
                      {metric.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Tentang Saya */}
        <section
          id="tentang"
          className="py-20 md:py-24 border-t border-[#C9CFD9] dark:border-[#252830] bg-[#ECEEF2] dark:bg-[#17191D]"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="deck-panel rounded-xl p-3">
                  <div className="group aspect-square w-full rounded-lg overflow-hidden bg-[#DCE0E6] dark:bg-[#0F1013] border border-[#C5CBD4] dark:border-[#2C3039]">
                    {portraitImgError ? (
                      <div className="w-full h-full bg-[#ECEEF2] dark:bg-[#1C1E23] flex items-center justify-center">
                        <span className="font-display text-4xl font-bold text-[#14161B] dark:text-[#F1F2F4]">
                          WHS
                        </span>
                      </div>
                    ) : (
                      <img
                        src={DEVELOPER_PROFILE.portraitImage}
                        alt={DEVELOPER_PROFILE.portraitImageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitImgError(true)}
                        className="w-full h-full object-cover object-top dark:brightness-[0.88] dark:contrast-[1.06] transition-all duration-500 ease-out group-hover:scale-[1.03] dark:group-hover:brightness-[0.96]"
                      />
                    )}
                  </div>
                </div>

                <div className="deck-well rounded-xl px-5 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="led-orange shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-mono text-[#525866] dark:text-[#8C929E]">
                        Basis Kerja
                      </p>
                      <p className="font-display text-base font-bold text-[#14161B] dark:text-[#F1F2F4] mt-0.5">
                        {DEVELOPER_PROFILE.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#434854] dark:text-[#B0B5C0]">
                    Remote · Hybrid
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="deck-panel rounded-xl p-7 sm:p-10 space-y-5">
                  <span className="deck-bolt absolute top-3.5 left-3.5" aria-hidden="true" />
                  <span className="deck-bolt absolute top-3.5 right-3.5" aria-hidden="true" />

                  <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40] pt-1">
                    01. Tentang Saya
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight text-[#14161B] dark:text-[#F1F2F4]">
                    Berpikir seperti engineer, peduli seperti desainer produk.
                  </h2>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#434854] dark:text-[#B0B5C0] max-w-[64ch]">
                    Halo, saya Winda. Selama lebih dari dua belas tahun terakhir, saya membantu
                    startup dan tim produk di Indonesia mengubah kebutuhan bisnis yang kompleks
                    menjadi aplikasi web yang tenang, cepat, dan mudah dipelihara.
                  </p>
                  <p className="text-[15px] sm:text-base leading-relaxed text-[#434854] dark:text-[#B0B5C0] max-w-[64ch]">
                    Latar belakang saya mencakup seluruh siklus pengembangan: mulai dari diskusi
                    kebutuhan, pemodelan skema PostgreSQL, perancangan REST maupun real-time API,
                    hingga penyusunan antarmuka React dan TypeScript yang aksesibel.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {PRINCIPLES.map((principle) => (
                    <div
                      key={principle.index}
                      className="deck-panel rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#8B93A3] dark:hover:border-[#4B505C] transition-colors"
                    >
                      <span className="font-mono text-xs font-semibold text-[#C93E00] dark:text-[#FF7A40] tabular-nums">
                        {principle.index}
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-display text-base font-bold leading-snug text-[#14161B] dark:text-[#F1F2F4]">
                          {principle.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-[#4F5563] dark:text-[#9AA0AC]">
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

        {/* Keahlian & Teknologi */}
        <section
          id="keahlian"
          className="py-20 md:py-24 border-t border-[#C9CFD9] dark:border-[#252830] bg-[#E6E8EC] dark:bg-[#141518]"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40]">
                  02. Keahlian &amp; Teknologi
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4]">
                  Perangkat utama yang saya gunakan sehari-hari.
                </h2>
              </div>
              <p className="text-sm text-[#4F5563] dark:text-[#9AA0AC] max-w-[34ch]">
                Dipilih karena stabilitas produksi, ekosistem kuat, dan kemudahan kolaborasi tim.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.index}
                  className="deck-panel rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs font-semibold text-[#C93E00] dark:text-[#FF7A40] tabular-nums">
                      {group.index}
                    </span>
                    <h3 className="text-xl font-bold text-[#14161B] dark:text-[#F1F2F4]">
                      {group.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4F5563] dark:text-[#9AA0AC]">
                      {group.description}
                    </p>
                  </div>
                  <div className="deck-well rounded-lg px-4 py-3.5">
                    <p className="text-xs sm:text-[13px] font-mono leading-relaxed text-[#1E222A] dark:text-[#E2E5EA]">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Daftar Proyek */}
        <section
          id="proyek"
          className="py-20 md:py-24 border-t border-[#C9CFD9] dark:border-[#252830] bg-[#ECEEF2] dark:bg-[#17191D]"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-xl space-y-2.5">
                <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40]">
                  03. Proyek Pilihan
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4]">
                  Studi kasus dari ide hingga produksi.
                </h2>
                <p className="text-[15px] text-[#434854] dark:text-[#B0B5C0]">
                  Pilih kategori melalui tombol sakelar atau klik kartu proyek untuk melihat detail
                  arsitektur.
                </p>
              </div>

              {/* Tactile Hardware Selector Keybank */}
              <div
                role="tablist"
                aria-label="Filter kategori proyek"
                className="deck-well rounded-lg p-1.5 inline-flex flex-wrap items-center gap-1.5 self-start lg:self-auto"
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
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-[5px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A] ${
                        isActive
                          ? 'synth-key-orange'
                          : 'synth-key text-[#2E333E] dark:text-[#C8CDD6]'
                      }`}
                    >
                      <span
                        className={
                          isActive ? 'w-1.5 h-1.5 rounded-full bg-[#111214]/85' : 'led-off'
                        }
                        aria-hidden="true"
                      />
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group deck-card rounded-xl overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5E1A]"
                  >
                    <ProjectVisual project={project} aspectClass="aspect-[4/3]" />

                    <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-xs font-mono text-[#5B616E] dark:text-[#9AA0AC]">
                            <span className="text-[#14161B] dark:text-[#F1F2F4] font-semibold">
                              {project.category}
                            </span>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="tabular-nums">{project.year}</span>
                          </p>
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-[5px] bg-[#E2E5EB] dark:bg-[#292C34] border border-[#C0C6D0] dark:border-[#3B404C] text-[#14161B] dark:text-[#D2D6DE] group-hover:bg-[#FF5E1A] group-hover:border-[#C9410C] dark:group-hover:border-[#FF9466] group-hover:text-[#111214] transition-colors shrink-0">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>

                        <h3 className="text-xl font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4] group-hover:text-[#C93E00] dark:group-hover:text-[#FF8A57] transition-colors">
                          {project.title} — {project.subtitle}
                        </h3>

                        <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#434854] dark:text-[#A6ACB8]">
                          {project.summary}
                        </p>
                      </div>

                      <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] pt-3.5 border-t border-[#D2D7E0] dark:border-[#2C3039]">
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
        <section
          id="pengalaman"
          className="py-20 md:py-24 border-t border-[#C9CFD9] dark:border-[#252830] bg-[#E6E8EC] dark:bg-[#141518]"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40]">
                04. Pengalaman
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#14161B] dark:text-[#F1F2F4]">
                Perjalanan karier di pengembangan web.
              </h2>
            </div>

            <div className="deck-panel rounded-xl overflow-hidden divide-y divide-[#C9CFD9] dark:divide-[#2A2D35]">
              {EXPERIENCES.map((exp, idx) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 hover:bg-white/60 dark:hover:bg-[#22252C]/70 transition-colors"
                >
                  <div className="lg:col-span-3 space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className={idx === 0 ? 'led-orange' : 'led-off'} aria-hidden="true" />
                      <p className="font-mono text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4] tabular-nums">
                        {exp.period}
                      </p>
                    </div>
                    <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] pl-4">
                      {exp.location}
                    </p>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#14161B] dark:text-[#F1F2F4]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#C93E00] dark:text-[#FF7A40] mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#434854] dark:text-[#B0B5C0] max-w-[68ch]">
                      {exp.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#4F5563] dark:text-[#9AA0AC] leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            className="font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40]"
                            aria-hidden="true"
                          >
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

      <footer className="border-t border-[#C5CBD4] dark:border-[#2A2D35] bg-[#DDE0E6] dark:bg-[#101114] py-9">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-mono text-[#4F5563] dark:text-[#8C929E]">
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.name}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#434854] dark:text-[#B0B5C0]">
            <a
              href="#tentang"
              className="hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors"
            >
              Tentang
            </a>
            <a
              href="#proyek"
              className="hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors"
            >
              Proyek
            </a>
            <a
              href="#kontak"
              className="hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors"
            >
              Kontak
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
