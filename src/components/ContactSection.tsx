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
    <section id="kontak" className="py-20 md:py-28 border-t-2 border-[#111111] bg-[#F4F4F0]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Dark high-contrast info bento block */}
          <div className="lg:col-span-5 bg-[#111111] text-[#F4F4F0] border-2 border-[#111111] brutal-shadow-lg p-7 sm:p-10 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="text-xs font-mono text-[#CCFF00]">05. Kontak & Kolaborasi</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.06] tracking-tight text-white">
                Mari diskusikan proyek web Anda berikutnya.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#D4D4D4]">
                Baik Anda sedang merancang produk baru dari nol, merapikan sistem yang sudah
                berjalan, maupun mencari rekan developer fullstack untuk tim Anda — silakan kirim
                pesan melalui formulir di samping.
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/20">
              <div>
                <p className="text-xs font-mono text-[#A3A3A3] mb-2">Email Langsung</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="text-base font-semibold text-white hover:text-[#CCFF00] transition-colors break-all"
                  >
                    {DEVELOPER_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#111111] bg-[#CCFF00] border border-[#CCFF00] hover:bg-white hover:border-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-[#A3A3A3] mb-1.5">Lokasi & Ketersediaan</p>
                <p className="text-[15px] font-semibold text-white">{DEVELOPER_PROFILE.location}</p>
                <p className="text-sm text-[#D4D4D4] mt-1">{DEVELOPER_PROFILE.availability}</p>
              </div>

              <div className="flex items-center gap-6 pt-1">
                <a
                  href={DEVELOPER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#CCFF00] hover:text-white transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={DEVELOPER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#CCFF00] hover:text-white transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Sharp white form bento block */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border-2 border-[#111111] brutal-shadow-lg p-7 sm:p-10 space-y-6 flex-1"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm font-bold text-[#111111]">
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Kusuma"
                    className="w-full px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#737373] bg-[#F4F4F0] border-2 border-[#111111] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#111111] transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-sm font-bold text-[#111111]">
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#737373] bg-[#F4F4F0] border-2 border-[#111111] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#111111] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-type" className="block text-sm font-bold text-[#111111]">
                  Jenis Kebutuhan
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-4 py-3 text-[15px] font-medium text-[#111111] bg-[#F4F4F0] border-2 border-[#111111] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#111111] transition-all"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-bold text-[#111111]">
                  Ceritakan Proyek Anda
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jelaskan singkat tujuan produk, estimasi waktu, atau tantangan teknis yang ingin diselesaikan."
                  className="w-full px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#737373] bg-[#F4F4F0] border-2 border-[#111111] focus:outline-none focus:bg-white focus:shadow-[3px_3px_0_0_#111111] transition-all resize-y min-h-[132px]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-bold text-[#111111] bg-[#FFE4E6] border-2 border-[#111111] px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-4 bg-[#CCFF00] border-2 border-[#111111] text-sm font-semibold text-[#111111]"
                >
                  <Check className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    Terima kasih, pesan Anda telah tercatat di peramban ini. Balasan biasanya
                    dikirim dalam 1 hari kerja.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs font-mono text-[#555555]">
                  Tersimpan lokal sebagai demo formulir.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-bold text-[#111111] bg-[#CCFF00] border-2 border-[#111111] brutal-btn whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesan
                </button>
              </div>
            </form>

            {history.length > 0 && (
              <div className="bg-white border-2 border-[#111111] brutal-shadow p-6 space-y-3">
                <h3 className="text-sm font-bold text-[#111111]">
                  Riwayat Pesan Terkirim ({history.length})
                </h3>
                <ul className="divide-y-2 divide-[#111111]/10 border-t-2 border-[#111111]">
                  {history.map((item) => (
                    <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#555555]">
                          <span className="font-bold text-[#111111]">{item.name}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.projectType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateId(item.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-[#333333] break-words">{item.message}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteHistory(item.id)}
                        aria-label={`Hapus pesan dari ${item.name}`}
                        className="p-2 text-[#111111] border-2 border-transparent hover:border-[#111111] hover:bg-[#FFE4E6] transition-colors shrink-0"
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
