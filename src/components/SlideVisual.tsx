import { useState } from 'react';
import { ArrowRight, Check, KeyRound, Lock, LockOpen, Shield, Users } from 'lucide-react';
import { SlideData } from '../data/slides';

export interface PresenterIdentity {
  presenter: string;
  nim: string;
  group: string;
}

interface SlideVisualProps {
  slide: SlideData;
  identity: PresenterIdentity;
  onUpdateIdentity: (next: PresenterIdentity) => void;
  onJumpToSlide: (index: number) => void;
  isPrint?: boolean;
}

const STATE_HEX_GRID = [
  ['32', '88', '31', 'e0'],
  ['43', '5a', '31', '37'],
  ['f6', '30', '98', '07'],
  ['a8', '8d', 'a2', '34'],
];

const ROUND_STEPS = [
  {
    id: 'subbytes',
    step: '01',
    name: 'SubBytes',
    role: 'Substitusi',
    summary: 'Setiap byte di dalam matriks State diganti dengan nilai baru menggunakan tabel pencarian standar (S-Box).',
    analogy: 'Mengganti tiap simbol kartu dengan simbol lain secara konsisten.',
    previewLabel: 'Setiap sel diganti nilai baru (S-Box)',
    highlightMode: 'cells' as const,
  },
  {
    id: 'shiftrows',
    step: '02',
    name: 'ShiftRows',
    role: 'Permutasi Baris',
    summary: 'Baris ke-0 tetap; baris ke-1 geser kiri 1 langkah, baris ke-2 geser 2 langkah, baris ke-3 geser 3 langkah.',
    analogy: 'Menggeser posisi deretan kartu pada tiap baris ke arah kiri.',
    previewLabel: 'Baris 1–3 digeser ke kiri (0, 1, 2, 3 sel)',
    highlightMode: 'rows' as const,
  },
  {
    id: 'mixcolumns',
    step: '03',
    name: 'MixColumns',
    role: 'Pencampuran Kolom',
    summary: 'Empat byte dalam satu kolom dicampur secara matematis sehingga satu perubahan kecil menyebar ke seluruh kolom.',
    analogy: 'Mengaduk isi setiap kolom kartu (dilewati pada round terakhir).',
    previewLabel: 'Setiap kolom dicampur secara vertikal',
    highlightMode: 'cols' as const,
  },
  {
    id: 'addroundkey',
    step: '04',
    name: 'AddRoundKey',
    role: 'Operasi Kunci (XOR)',
    summary: 'Matriks State digabungkan bit demi bit dengan kunci turunan (Round Key) menggunakan operasi logika XOR.',
    analogy: 'Mengunci tumpukan kartu yang sudah teracak dengan kode rahasia putaran.',
    previewLabel: 'Digabung dengan Round Key (XOR)',
    highlightMode: 'xor' as const,
  },
];

export function SlideVisual({
  slide,
  identity,
  onUpdateIdentity,
  onJumpToSlide,
  isPrint = false,
}: SlideVisualProps) {
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [partyCount, setPartyCount] = useState(4);
  const [activeRow, setActiveRow] = useState<number | null>(1);
  const [activeRoundIdx, setActiveRoundIdx] = useState(0);

  switch (slide.visualType) {
    case 'title': {
      return (
        <div className="flex flex-col justify-between gap-8">
          <div className="grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-400">Durasi Presentasi</p>
              <p className="mt-1 font-mono text-lg font-medium text-slate-100 tabular-nums">
                ±15 Menit
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Cakupan Materi</p>
              <p className="mt-1 font-mono text-lg font-medium text-slate-100 tabular-nums">
                9 Poin · 3 Sesi
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Standar Acuan</p>
              <p className="mt-1 font-mono text-lg font-medium text-sky-200 tabular-nums">
                NIST FIPS 197
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-400">Identitas Penyaji</p>
              {!isPrint && (
                <button
                  type="button"
                  onClick={() => setEditingIdentity((prev) => !prev)}
                  className="text-xs font-medium text-sky-300 transition-colors hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                >
                  {editingIdentity ? 'Simpan identitas' : 'Ubah identitas'}
                </button>
              )}
            </div>

            {editingIdentity && !isPrint ? (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="text-xs text-slate-400">Nama Penyaji</span>
                  <input
                    type="text"
                    value={identity.presenter}
                    onChange={(e) =>
                      onUpdateIdentity({ ...identity, presenter: e.target.value })
                    }
                    placeholder="Contoh: Tim Presenter"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#060911] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-300/60 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-400">NIM / Kelas</span>
                  <input
                    type="text"
                    value={identity.nim}
                    onChange={(e) => onUpdateIdentity({ ...identity, nim: e.target.value })}
                    placeholder="Contoh: Jaringan Komputer A"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#060911] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-300/60 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-400">Kelompok</span>
                  <input
                    type="text"
                    value={identity.group}
                    onChange={(e) => onUpdateIdentity({ ...identity, group: e.target.value })}
                    placeholder="Contoh: Kelompok 1"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-[#060911] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-300/60 focus:outline-none"
                  />
                </label>
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">Penyaji</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">{identity.presenter}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">NIM / Kelas</p>
                  <p className="mt-0.5 font-mono text-sm text-slate-200 tabular-nums">
                    {identity.nim}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Kelompok</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-200">{identity.group}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      );
    }

    case 'agenda': {
      const sessions = [
        {
          title: 'Sesi 1 · Fondasi Kunci Privat',
          time: '±4,5 menit',
          accent: 'text-sky-300',
          items: [
            { label: 'Pengantar: Kamus Mini Istilah Dasar', slideIndex: 2 },
            { label: '01. Pengertian Kunci Privat', slideIndex: 3 },
            { label: '02. Fungsi & Peran Kunci Privat', slideIndex: 4 },
            { label: '03. Prinsip Kerja Kriptografi Simetris', slideIndex: 5 },
          ],
        },
        {
          title: 'Sesi 2 · Algoritma AES',
          time: '±6 menit',
          accent: 'text-indigo-200',
          items: [
            { label: '04. Pengertian & Sejarah AES', slideIndex: 6 },
            { label: '05. Struktur & Matriks State 4×4', slideIndex: 7 },
            { label: '06. Tahapan Enkripsi & Dekripsi (4 Round)', slideIndex: 8 },
            { label: '07. Jenis Ukuran Kunci (128/192/256 bit)', slideIndex: 9 },
          ],
        },
        {
          title: 'Sesi 3 · Evaluasi & Penerapan',
          time: '±4 menit',
          accent: 'text-amber-200',
          items: [
            { label: '08. Kelebihan & Kekurangan AES', slideIndex: 10 },
            { label: '09. Contoh Penerapan di Jaringan', slideIndex: 11 },
            { label: 'Penutup: Kesimpulan & Tanya Jawab', slideIndex: 12 },
          ],
        },
      ];

      return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {sessions.map((sec) => (
            <div
              key={sec.title}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B101D]/80 p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                  <h3 className={`text-sm font-semibold ${sec.accent}`}>{sec.title}</h3>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {sec.time}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {sec.items.map((item) => (
                    <li key={item.label}>
                      {isPrint ? (
                        <span className="text-sm text-slate-200">{item.label}</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onJumpToSlide(item.slideIndex)}
                          className="group flex w-full items-start justify-between gap-2 text-left text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                        >
                          <span className="leading-snug">{item.label}</span>
                          <span className="mt-0.5 shrink-0 font-mono text-xs text-slate-500 tabular-nums transition-colors group-hover:text-sky-300">
                            {String(item.slideIndex + 1).padStart(2, '0')}
                          </span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'glossary': {
      const terms = [
        { term: 'Plaintext', desc: 'Pesan asli yang terbaca manusia', sample: '"Halo Dunia"' },
        { term: 'Enkripsi', desc: 'Proses mengacak pesan dengan kunci', sample: 'Mengunci data' },
        { term: 'Ciphertext', desc: 'Pesan acak yang tidak terbaca luar', sample: '"9f3a·b8c1..."' },
        { term: 'Dekripsi', desc: 'Mengembalikan pesan acak ke asli', sample: 'Membuka data' },
        { term: 'Kunci (Key)', desc: 'Kode rahasia penentu acakan', sample: '128 / 256 bit' },
      ];
      return (
        <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">Alur Transformasi Istilah</p>
          <div className="mt-4 space-y-2.5">
            {terms.map((item, idx) => (
              <div
                key={item.term}
                className="flex items-center justify-between gap-4 rounded-lg border border-white/8 bg-[#070B14] px-4 py-2.5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{item.term}</p>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs text-sky-200/90 tabular-nums">
                  {item.sample}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'private-key': {
      return (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">
            Pengaruh Kunci terhadap Hasil Enkripsi
          </p>

          <div className="space-y-3">
            <div className="rounded-lg border border-white/10 bg-[#070B14] p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Pesan Sama</span>
                <span className="font-mono text-slate-300">"KIRIM_DATA"</span>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="rounded-md border border-sky-300/20 bg-sky-300/5 px-3 py-2">
                  <p className="text-xs text-sky-300">Kunci Privat A</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-200">K1 = 4A9F...12</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <div className="rounded-md border border-white/10 bg-[#0B101D] px-3 py-2">
                  <p className="text-xs text-slate-400">Ciphertext 1</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-200">7e1b·c04a</p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#070B14] p-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Pesan Sama</span>
                <span className="font-mono text-slate-300">"KIRIM_DATA"</span>
              </div>
              <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="rounded-md border border-indigo-300/20 bg-indigo-300/5 px-3 py-2">
                  <p className="text-xs text-indigo-200">Kunci Privat B</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-200">K2 = 9C02...8E</p>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <div className="rounded-md border border-white/10 bg-[#0B101D] px-3 py-2">
                  <p className="text-xs text-slate-400">Ciphertext 2</p>
                  <p className="mt-0.5 font-mono text-xs text-slate-200">a49d·11f3</p>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-400">
            Mengubah 1 bit saja pada kunci privat akan mengubah hasil ciphertext secara total.
          </p>
        </div>
      );
    }

    case 'key-roles': {
      const roles = [
        {
          icon: Shield,
          title: 'Kerahasiaan Data',
          detail: 'Menjaga paket jaringan agar tidak terbaca pihak penyadap.',
        },
        {
          icon: KeyRound,
          title: 'Kendali Akses',
          detail: 'Hanya pemegang kunci yang berhak mengunci dan membuka data.',
        },
        {
          icon: Lock,
          title: 'Prinsip Kerckhoffs',
          detail: 'Algoritma dipublikasikan terbuka; rahasia bertumpu pada kunci.',
        },
      ];
      return (
        <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">Tiga Peran Utama Kunci Privat</p>
          <div className="mt-4 space-y-3">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <div
                  key={r.title}
                  className="flex items-start gap-3.5 rounded-lg border border-white/8 bg-[#070B14] p-4"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{r.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{r.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'symmetric-flow': {
      const totalKeys = (partyCount * (partyCount - 1)) / 2;
      return (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">Alur Kriptografi Simetris</p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
            <div className="rounded-lg border border-white/10 bg-[#070B14] p-3 text-center">
              <p className="text-xs text-slate-400">Pengirim</p>
              <p className="mt-1 text-sm font-semibold text-slate-100">Plaintext</p>
            </div>
            <ArrowRight className="mx-auto hidden h-4 w-4 text-slate-500 sm:block" aria-hidden="true" />
            <div className="rounded-lg border border-sky-300/25 bg-sky-300/10 p-3 text-center">
              <div className="flex items-center justify-center gap-1.5 text-xs text-sky-300">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enkripsi</span>
              </div>
              <p className="mt-1 font-mono text-xs text-slate-200">Kunci Privat K</p>
            </div>
            <ArrowRight className="mx-auto hidden h-4 w-4 text-slate-500 sm:block" aria-hidden="true" />
            <div className="rounded-lg border border-white/10 bg-[#070B14] p-3 text-center">
              <p className="text-xs text-slate-400">Jalur Jaringan</p>
              <p className="mt-1 font-mono text-sm font-medium text-slate-200">Ciphertext</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex items-center justify-center gap-2 rounded-lg border border-sky-300/25 bg-sky-300/10 p-3">
              <LockOpen className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span className="text-xs font-medium text-slate-100">
                Dekripsi memakai Kunci Privat K yang sama
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#070B14] p-3">
              <span className="text-xs text-slate-400">Penerima membaca kembali</span>
              <span className="text-xs font-semibold text-slate-100">Plaintext</span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#070B14] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Users className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>Simulasi Jumlah Kunci Unik: n(n−1)/2</span>
              </div>
              <span className="font-mono text-xs text-sky-300 tabular-nums">
                {partyCount} pihak → {totalKeys} kunci
              </span>
            </div>
            {!isPrint && (
              <div className="mt-3 flex items-center gap-3">
                <span className="font-mono text-xs text-slate-500 tabular-nums">n = 2</span>
                <input
                  type="range"
                  min={2}
                  max={20}
                  value={partyCount}
                  onChange={(e) => setPartyCount(Number(e.target.value))}
                  aria-label="Jumlah pihak berkomunikasi"
                  className="h-1.5 w-full cursor-pointer accent-sky-300"
                />
                <span className="font-mono text-xs text-slate-500 tabular-nums">n = 20</span>
              </div>
            )}
          </div>
        </div>
      );
    }

    case 'aes-history': {
      const milestones = [
        {
          year: '1977',
          title: 'Standar DES (56 bit)',
          note: 'Standar lama yang kini terlalu pendek dan rentan terhadap pencarian paksa (brute-force).',
        },
        {
          year: '2000',
          title: 'Algoritma Rijndael Terpilih',
          note: 'Karya Joan Daemen & Vincent Rijmen (Belgia) memenangkan seleksi terbuka NIST.',
        },
        {
          year: '2001',
          title: 'Resmi Menjadi AES (FIPS 197)',
          note: 'Dipublikasikan sebagai standar enkripsi simetris global dengan blok tetap 128 bit.',
        },
      ];
      return (
        <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">Lini Masa Standardisasi AES</p>
          <div className="mt-4 space-y-3">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="flex items-start gap-4 rounded-lg border border-white/8 bg-[#070B14] p-4"
              >
                <span className="shrink-0 font-mono text-sm font-semibold text-indigo-200 tabular-nums">
                  {m.year}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-100">{m.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{m.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'state-matrix': {
      return (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-400">
              Matriks State 4×4 (16 Byte = 128 Bit)
            </p>
            <span className="font-mono text-xs text-indigo-200 tabular-nums">
              {activeRow !== null ? `Baris ${activeRow + 1} disorot` : 'Klik baris untuk sorot'}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {STATE_HEX_GRID.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                const isHighlighted = activeRow === rIdx;
                const byteNum = cIdx * 4 + rIdx;
                return (
                  <button
                    key={`${rIdx}-${cIdx}`}
                    type="button"
                    onClick={() => setActiveRow(rIdx)}
                    className={`rounded-lg border px-2 py-3 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                      isHighlighted
                        ? 'border-indigo-300/45 bg-indigo-300/15 text-white'
                        : 'border-white/10 bg-[#070B14] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <p className="font-mono text-[10px] text-slate-500 tabular-nums">
                      B{String(byteNum).padStart(2, '0')}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium tabular-nums">{cell}</p>
                  </button>
                );
              })
            )}
          </div>

          <p className="text-xs leading-relaxed text-slate-400">
            Tiap kotak mewakili 1 byte (8 bit). Seluruh operasi AES bekerja mengacak papan 4×4 ini
            secara berulang.
          </p>
        </div>
      );
    }

    case 'round-operations': {
      const current = ROUND_STEPS[activeRoundIdx];
      return (
        <div className="space-y-4 rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-400">Empat Operasi Satu Round AES</p>
            <span className="font-mono text-xs text-indigo-200 tabular-nums">
              Langkah {current.step} / 04
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ROUND_STEPS.map((step, idx) => {
              const active = idx === activeRoundIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveRoundIdx(idx)}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                    active
                      ? 'border-indigo-300/45 bg-indigo-300/15 text-white'
                      : 'border-white/10 bg-[#070B14] text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  <p className="font-mono text-[10px] text-slate-400 tabular-nums">{step.step}</p>
                  <p className="mt-0.5 truncate text-xs font-semibold">{step.name}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-white/10 bg-[#070B14] p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-100">
                {current.step}. {current.name}
              </h3>
              <span className="text-xs text-indigo-200">{current.role}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{current.summary}</p>
            <p className="mt-2 border-t border-white/8 pt-2 text-xs text-slate-400">
              Analogi: {current.analogy}
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-[#070B14] px-3.5 py-2.5 text-xs text-slate-400">
            <span>{current.previewLabel}</span>
            <span className="font-mono text-slate-300">Round terakhir: tanpa MixColumns</span>
          </div>
        </div>
      );
    }

    case 'key-sizes': {
      const variants = [
        {
          name: 'AES-128',
          keyBits: '128 bit',
          blockBits: '128 bit',
          rounds: '10 round',
          use: 'HTTPS, Wi-Fi WPA2, streaming cepat',
        },
        {
          name: 'AES-192',
          keyBits: '192 bit',
          blockBits: '128 bit',
          rounds: '12 round',
          use: 'Sistem korporat & keamanan menengah-tinggi',
        },
        {
          name: 'AES-256',
          keyBits: '256 bit',
          blockBits: '128 bit',
          rounds: '14 round',
          use: 'Enkripsi disk, arsip bank, VPN keamanan tinggi',
        },
      ];
      return (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B101D]/80">
          <div className="border-b border-white/10 px-5 py-3.5">
            <p className="text-xs font-medium text-slate-400">
              Perbandingan Varian Ukuran Kunci AES
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-[#070B14] text-slate-400">
                  <th className="px-4 py-3 font-medium">Varian</th>
                  <th className="px-4 py-3 font-medium">Kunci</th>
                  <th className="px-4 py-3 font-medium">Blok</th>
                  <th className="px-4 py-3 font-medium">Putaran</th>
                  <th className="px-4 py-3 font-medium">Penggunaan Umum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {variants.map((v) => (
                  <tr key={v.name} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3.5 font-mono font-medium text-indigo-200">
                      {v.name}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-slate-200 tabular-nums">
                      {v.keyBits}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-slate-400 tabular-nums">
                      {v.blockBits}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-slate-100 tabular-nums">
                      {v.rounds}
                    </td>
                    <td className="px-4 py-3.5 text-slate-300">{v.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    case 'pros-cons': {
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
            <p className="text-xs font-semibold text-sky-300">Kelebihan Utama</p>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-300">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Sangat cepat, didukung hardware CPU modern (AES-NI).</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Teruji publik secara terbuka sejak tahun 2001 (FIPS 197).</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                <span>Kombinasi kunci 128/256 bit mustahil ditebak brute-force saat ini.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
            <p className="text-xs font-semibold text-amber-200">Keterbatasan & Solusi</p>
            <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-slate-300">
              <li className="border-b border-white/8 pb-2">
                <span className="font-medium text-slate-100">Distribusi kunci: </span>
                Perlu pertukaran asimetris (TLS/RSA/ECDH) di awal sesi.
              </li>
              <li className="border-b border-white/8 pb-2">
                <span className="font-medium text-slate-100">Mode operasi: </span>
                Hindari ECB; gunakan mode aman seperti GCM atau CBC.
              </li>
              <li>
                <span className="font-medium text-slate-100">Bukan tanda tangan: </span>
                AES fokus kerahasiaan; otentikasi butuh MAC / mode GCM.
              </li>
            </ul>
          </div>
        </div>
      );
    }

    case 'applications': {
      const apps = [
        {
          name: 'Wi-Fi WPA2 & WPA3',
          layer: 'Lapisan Akses Nirkabel',
          desc: 'Mengenkripsi setiap paket udara antara perangkat dan router.',
        },
        {
          name: 'HTTPS / TLS',
          layer: 'Keamanan Web Browser',
          desc: 'Melindungi login, transaksi perbankan, dan lalu lintas situs web.',
        },
        {
          name: 'VPN (IPsec & OpenVPN)',
          layer: 'Terowongan Jaringan',
          desc: 'Membungkus lalu lintas internet saat terhubung lewat Wi-Fi publik.',
        },
        {
          name: 'BitLocker & FileVault',
          layer: 'Penyimpanan Perangkat',
          desc: 'Mengunci seluruh isi hard disk/SSD agar aman jika laptop hilang.',
        },
        {
          name: 'Aplikasi Pesan Instan',
          layer: 'Komunikasi End-to-End',
          desc: 'Menjaga isi obrolan pribadi hanya terbaca oleh pengirim & penerima.',
        },
      ];
      return (
        <div className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5">
          <p className="text-xs font-medium text-slate-400">Ekosistem Penerapan AES</p>
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {apps.map((app) => (
              <div
                key={app.name}
                className="rounded-lg border border-white/8 bg-[#070B14] p-3.5 last:sm:col-span-2"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-100">{app.name}</p>
                  <span className="text-[11px] text-amber-200/80">{app.layer}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'closing': {
      const takeaways = [
        {
          num: '01',
          title: 'Kunci Privat Adalah Inti Keamanan',
          desc: 'Algoritma dibuat terbuka untuk diuji, tetapi kunci rahasia wajib dijaga ketat oleh pihak berwenang.',
        },
        {
          num: '02',
          title: 'Simetris Cepat untuk Data Besar',
          desc: 'Satu kunci bersama membuat proses sangat ringan; pertukaran kuncinya dibantu protokol asimetris di awal.',
        },
        {
          num: '03',
          title: 'AES Standar Dunia yang Terbukti',
          desc: 'Matriks State 4×4 dan 4 operasi round (10/12/14 putaran) melindungi Wi-Fi, HTTPS, VPN, hingga disk kita.',
        },
      ];
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {takeaways.map((t) => (
              <div
                key={t.num}
                className="rounded-xl border border-white/10 bg-[#0B101D]/80 p-5"
              >
                <p className="font-mono text-xs text-sky-300 tabular-nums">{t.num}</p>
                <h3 className="mt-2 text-sm font-semibold text-slate-100">{t.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0B101D]/80 px-6 py-5">
            <div>
              <p className="text-base font-semibold text-slate-100">
                Terima Kasih · Sesi Tanya Jawab
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Silakan ajukan pertanyaan terkait kunci privat, kriptografi simetris, atau alur AES.
              </p>
            </div>
            {!isPrint && (
              <button
                type="button"
                onClick={() => onJumpToSlide(0)}
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                Kembali ke Slide Awal
              </button>
            )}
          </div>
        </div>
      );
    }
  }
}
