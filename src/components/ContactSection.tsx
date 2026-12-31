import { useState, useEffect, type FormEvent } from 'react';
import { Check, Copy, Send, Trash2, ArrowUpRight } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolio';

interface SavedMessage {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'portfolio_contact_messages_v1';

const PROJECT_TYPES = [
  'Aplikasi Web Fullstack',
  'Frontend & Redesign UI',
  'Backend & Integrasi API',
  'Konsultasi / Kolaborasi Tim',
];

function formatDateId(iso: string) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<SavedMessage[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedMessage[];
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // ignore storage read error
    }
  }, []);

  const persistHistory = (next: SavedMessage[]) => {
    setHistory(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage write error
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Mohon isi nama lengkap Anda.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (trimmedMessage.length < 15) {
      setError('Mohon ceritakan kebutuhan proyek minimal 15 karakter.');
      return;
    }

    setError(null);
    const entry: SavedMessage = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    persistHistory([entry, ...history].slice(0, 5));
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  const handleDeleteHistory = (id: string) => {
    persistHistory(history.filter((item) => item.id !== id));
  };

  return (
    <section
      id="kontak"
      className="py-20 md:py-24 border-t border-[#C9CFD9] dark:border-[#2A2D35] bg-[#E6E8EC] dark:bg-[#141518]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 deck-panel rounded-xl p-7 sm:p-9 flex flex-col justify-between gap-10">
            <span className="deck-bolt absolute top-3.5 left-3.5" aria-hidden="true" />
            <span className="deck-bolt absolute top-3.5 right-3.5" aria-hidden="true" />

            <div className="space-y-4 pt-2">
              <p className="text-xs font-mono font-semibold text-[#C93E00] dark:text-[#FF7A40]">
                05. Kontak &amp; Kolaborasi
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight text-[#14161B] dark:text-[#F1F2F4]">
                Mari diskusikan proyek web Anda berikutnya.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#434854] dark:text-[#B0B5C0]">
                Baik Anda sedang merancang produk baru dari nol, merapikan sistem yang sudah
                berjalan, maupun mencari rekan developer fullstack untuk tim Anda — kirim pesan
                melalui panel di samping.
              </p>
            </div>

            <div className="deck-well rounded-lg p-5 space-y-5">
              <div>
                <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] mb-2">
                  Email Langsung
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="text-sm sm:text-base font-semibold text-[#14161B] dark:text-[#F1F2F4] hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors break-all"
                  >
                    {DEVELOPER_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-[5px] synth-key whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
                  >
                    <span className={copied ? 'led-orange' : 'led-off'} aria-hidden="true" />
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-[#C93E00] dark:text-[#FF7A40]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#C4CAD4] dark:border-[#262932]">
                <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E] mb-1">
                  Lokasi &amp; Ketersediaan
                </p>
                <p className="text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4]">
                  {DEVELOPER_PROFILE.location}
                </p>
                <p className="text-xs sm:text-sm text-[#4F5563] dark:text-[#9AA0AC] mt-1">
                  {DEVELOPER_PROFILE.availability}
                </p>
              </div>

              <div className="flex items-center gap-6 pt-3 border-t border-[#C4CAD4] dark:border-[#262932]">
                <a
                  href={DEVELOPER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4] hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={DEVELOPER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14161B] dark:text-[#F1F2F4] hover:text-[#C93E00] dark:hover:text-[#FF7A40] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="deck-panel rounded-xl p-7 sm:p-9 space-y-5 flex-1"
            >
              <span className="deck-bolt absolute top-3.5 left-3.5" aria-hidden="true" />
              <span className="deck-bolt absolute top-3.5 right-3.5" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-[#434854] dark:text-[#B0B5C0]"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Kusuma"
                    className="w-full px-4 py-3 text-[15px] rounded-[6px] placeholder:text-[#6B7280] dark:placeholder:text-[#666C78] deck-input"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-[#434854] dark:text-[#B0B5C0]"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-4 py-3 text-[15px] rounded-[6px] placeholder:text-[#6B7280] dark:placeholder:text-[#666C78] deck-input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-type"
                  className="block text-xs font-mono text-[#434854] dark:text-[#B0B5C0]"
                >
                  Jenis Kebutuhan
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 text-[15px] rounded-[6px] deck-input"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option
                      key={type}
                      value={type}
                      className="bg-white dark:bg-[#1C1E23] text-[#14161B] dark:text-[#F1F2F4]"
                    >
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-[#434854] dark:text-[#B0B5C0]"
                >
                  Ceritakan Proyek Anda
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jelaskan singkat tujuan produk, estimasi waktu, atau tantangan teknis yang ingin diselesaikan."
                  className="w-full px-4 py-3 text-[15px] rounded-[6px] placeholder:text-[#6B7280] dark:placeholder:text-[#666C78] deck-input resize-y min-h-[132px]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-[#991B1B] dark:text-[#FFB4A2] bg-[#FEE2E2] dark:bg-[#2C1814] border border-[#F87171] dark:border-[#8F3524] rounded-[6px] px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-3 p-3.5 rounded-[6px] bg-[#FFF1EA] dark:bg-[#231813] border border-[#FF5E1A]/50 text-sm text-[#14161B] dark:text-[#F1F2F4]"
                >
                  <span className="led-orange shrink-0" aria-hidden="true" />
                  <span>
                    Terima kasih, pesan Anda telah tercatat di peramban ini. Balasan biasanya
                    dikirim dalam 1 hari kerja.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs font-mono text-[#5B616E] dark:text-[#8C929E]">
                  Tersimpan lokal sebagai demo formulir.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-[6px] synth-key-orange whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5E1A]"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesan
                </button>
              </div>
            </form>

            {history.length > 0 && (
              <div className="deck-panel rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="led-orange" aria-hidden="true" />
                  <h3 className="text-xs font-mono font-semibold text-[#14161B] dark:text-[#F1F2F4]">
                    Riwayat Pesan Terkirim ({history.length})
                  </h3>
                </div>
                <ul className="divide-y divide-[#D2D7E0] dark:divide-[#2A2D35] border-t border-[#D2D7E0] dark:border-[#2A2D35]">
                  {history.map((item) => (
                    <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B616E] dark:text-[#9AA0AC]">
                          <span className="font-semibold text-[#14161B] dark:text-[#F1F2F4]">
                            {item.name}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.projectType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateId(item.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-[#434854] dark:text-[#B0B5C0] break-words">
                          {item.message}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteHistory(item.id)}
                        aria-label={`Hapus pesan dari ${item.name}`}
                        className="p-2 rounded-[5px] text-[#5B616E] dark:text-[#8C929E] hover:text-[#991B1B] dark:hover:text-[#FFB4A2] hover:bg-[#FEE2E2] dark:hover:bg-[#2C1814] transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
