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
    <section id="kontak" className="py-20 md:py-28 border-t border-[#E4E4E7]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#1D4ED8]">Kontak</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111318]">
                Mari diskusikan proyek web Anda berikutnya.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#525866] max-w-[46ch]">
                Baik Anda sedang merancang produk baru dari nol, merapikan sistem yang sudah
                berjalan, maupun mencari rekan developer fullstack untuk tim Anda — silakan kirim
                pesan melalui formulir di samping.
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-[#E4E4E7]">
              <div>
                <p className="text-xs font-medium text-[#6B7280] mb-1.5">Email Langsung</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="text-base font-medium text-[#111318] hover:text-[#1D4ED8] transition-colors"
                  >
                    {DEVELOPER_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#525866] hover:text-[#111318] border border-[#E4E4E7] rounded-md bg-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#1D4ED8]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-[#6B7280] mb-1.5">Lokasi &amp; Ketersediaan</p>
                <p className="text-[15px] text-[#111318]">{DEVELOPER_PROFILE.location}</p>
                <p className="text-sm text-[#525866] mt-0.5">{DEVELOPER_PROFILE.availability}</p>
              </div>

              <div className="flex items-center gap-6 pt-1">
                <a
                  href={DEVELOPER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#111318] hover:text-[#1D4ED8] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={DEVELOPER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-[#111318] hover:text-[#1D4ED8] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#111318]">
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Kusuma"
                    className="w-full px-3.5 py-2.5 text-[15px] text-[#111318] placeholder:text-[#9CA3AF] bg-[#FAFAFA] border border-[#D4D8E1] rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#111318]">
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@perusahaan.com"
                    className="w-full px-3.5 py-2.5 text-[15px] text-[#111318] placeholder:text-[#9CA3AF] bg-[#FAFAFA] border border-[#D4D8E1] rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-type" className="block text-sm font-medium text-[#111318]">
                  Jenis Kebutuhan
                </label>
                <select
                  id="contact-type"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-[15px] text-[#111318] bg-[#FAFAFA] border border-[#D4D8E1] rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-colors"
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#111318]">
                  Ceritakan Proyek Anda
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jelaskan singkat tujuan produk, estimasi waktu, atau tantangan teknis yang ingin diselesaikan."
                  className="w-full px-3.5 py-2.5 text-[15px] text-[#111318] placeholder:text-[#9CA3AF] bg-[#FAFAFA] border border-[#D4D8E1] rounded-lg focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 transition-colors resize-y min-h-[128px]"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-[#B91C1C]">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-sm text-[#1E3A8A]"
                >
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#1D4ED8]" />
                  <span>
                    Terima kasih, pesan Anda telah tercatat di peramban ini. Balasan biasanya
                    dikirim dalam 1 hari kerja.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#6B7280]">
                  Data tersimpan lokal sebagai demonstrasi formulir.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] active:scale-[0.99] rounded-lg transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Send className="w-4 h-4" />
                  Kirim Pesan
                </button>
              </div>
            </form>

            {history.length > 0 && (
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-semibold text-[#111318]">
                  Riwayat Pesan Terkirim ({history.length})
                </h3>
                <ul className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
                  {history.map((item) => (
                    <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
                          <span className="font-medium text-[#111318]">{item.name}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.projectType}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatDateId(item.createdAt)}
                          </span>
                        </div>
                        <p className="text-sm text-[#454A54] break-words">{item.message}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteHistory(item.id)}
                        aria-label={`Hapus pesan dari ${item.name}`}
                        className="p-2 text-[#6B7280] hover:text-[#B91C1C] rounded-md transition-colors shrink-0"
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
