import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid2x2,
  Maximize2,
  Minimize2,
  Printer,
  StickyNote,
  X,
} from 'lucide-react';
import { PresenterIdentity, SlideVisual } from './components/SlideVisual';
import { SpaceBackdrop } from './components/SpaceBackdrop';
import { SESSION_META, SlideData, SLIDES } from './data/slides';

const FIFTEEN_MINUTES_SEC = 15 * 60;

function formatTimer(seconds: number): string {
  const mins = Math.floor(Math.abs(seconds) / 60);
  const secs = Math.abs(seconds) % 60;
  const prefix = seconds < 0 ? '-' : '';
  return `${prefix}${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function SlideContentCard({
  slide,
  identity,
  onUpdateIdentity,
  onJumpToSlide,
  isPrint = false,
}: {
  slide: SlideData;
  identity: PresenterIdentity;
  onUpdateIdentity: (next: PresenterIdentity) => void;
  onJumpToSlide: (index: number) => void;
  isPrint?: boolean;
}) {
  const sessionMeta = SESSION_META[slide.session];
  const isFullWidthVisual =
    slide.visualType === 'title' ||
    slide.visualType === 'agenda' ||
    slide.visualType === 'closing';

  return (
    <article className="rounded-2xl border border-white/10 bg-[#090D18]/85 p-6 shadow-2xl shadow-black/40 sm:p-10">
      {/* Unboxed editorial metadata with typographic separators */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span className={`font-medium ${sessionMeta.accentText}`}>{slide.sessionLabel}</span>
        <span aria-hidden="true">·</span>
        <span>{slide.pointLabel}</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">{slide.durationLabel}</span>
      </div>

      {/* Headline */}
      <header className="mt-3 max-w-3xl">
        <h1
          className="font-semibold tracking-tight text-slate-50"
          style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)', lineHeight: 1.18 }}
        >
          {slide.title}
        </h1>
        {slide.subtitle && (
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
            {slide.subtitle}
          </p>
        )}
      </header>

      {/* Main Slide Body */}
      {isFullWidthVisual ? (
        <div className="mt-8">
          <SlideVisual
            slide={slide}
            identity={identity}
            onUpdateIdentity={onUpdateIdentity}
            onJumpToSlide={onJumpToSlide}
            isPrint={isPrint}
          />
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left editorial prose + layman box */}
          <div className="space-y-6 lg:col-span-6">
            <ul className="space-y-4">
              {slide.bullets.map((bullet, idx) => (
                <li key={bullet.lead} className="flex items-start gap-3.5">
                  <span className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-100 sm:text-[15px]">
                      {bullet.lead}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">{bullet.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            {slide.laymanBox && (
              <div className="rounded-xl border border-white/10 bg-[#0B101D]/90 p-4">
                <p className={`text-xs font-semibold ${sessionMeta.accentText}`}>
                  {slide.laymanBox.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {slide.laymanBox.text}
                </p>
              </div>
            )}
          </div>

          {/* Right visual / interactive diagram */}
          <div className="lg:col-span-6">
            <SlideVisual
              slide={slide}
              identity={identity}
              onUpdateIdentity={onUpdateIdentity}
              onJumpToSlide={onJumpToSlide}
              isPrint={isPrint}
            />
          </div>
        </div>
      )}
    </article>
  );
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const [showOverview, setShowOverview] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(FIFTEEN_MINUTES_SEC);
  const [identity, setIdentity] = useState<PresenterIdentity>({
    presenter: 'Tim Mahasiswa Jaringan Komputer',
    nim: 'Semester 1 · Kelas A',
    group: 'Kelompok 1',
  });

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const currentSlide = SLIDES[currentIndex];
  const progressPercent = ((currentIndex + 1) / SLIDES.length) * 100;

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setCurrentIndex(clamped);
    setShowOverview(false);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen may be blocked inside embedded iframe contexts; keep deck usable.
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape' && showOverview) {
        setShowOverview(false);
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowNotes((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        void toggleFullscreen();
      } else if (e.key === 'g' || e.key === 'G') {
        e.preventDefault();
        setShowOverview((prev) => !prev);
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setTimerRunning((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextSlide, prevSlide, showOverview, toggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const sessionJumpLinks = [
    { label: 'Pembuka', index: 0, active: currentSlide.session === 'pembuka' },
    { label: 'Sesi 1', index: 2, active: currentSlide.session === 'sesi1' },
    { label: 'Sesi 2', index: 6, active: currentSlide.session === 'sesi2' },
    { label: 'Sesi 3', index: 10, active: currentSlide.session === 'sesi3' },
    { label: 'Penutup', index: 12, active: currentSlide.session === 'penutup' },
  ];

  return (
    <div className="relative min-h-screen bg-[#060911] text-slate-100">
      <SpaceBackdrop />

      {/* Top thin progress hairline */}
      <div
        className="no-print fixed inset-x-0 top-0 z-30 h-[2px] bg-white/5"
        role="progressbar"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={1}
        aria-valuemax={SLIDES.length}
        aria-label="Progres slide presentasi"
      >
        <div
          className="h-full bg-sky-300/70 transition-all duration-200 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main interactive viewport */}
      <div className="no-print relative z-10 flex min-h-screen flex-col">
        {/* Strict 3-zone Top Bar */}
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-8 px-6 py-4 sm:px-10">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="shrink-0 whitespace-nowrap text-sm font-semibold tracking-tight text-slate-100 transition-colors hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            Kunci Privat &amp; AES
          </button>

          {/* Zone 2: Clean single-line session nav links */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi sesi">
            {sessionJumpLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => goToSlide(link.index)}
                className={`shrink-0 whitespace-nowrap border-b pb-0.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                  link.active
                    ? 'border-sky-300/80 text-slate-100'
                    : 'border-transparent text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setShowNotes((prev) => !prev)}
              aria-pressed={showNotes}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                showNotes
                  ? 'border-amber-200/35 bg-amber-200/10 text-amber-100'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              <StickyNote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showNotes ? 'Sembunyikan Catatan' : 'Tampilkan Catatan'}</span>
            </button>
          </div>
        </header>

        {/* Central Slide Stage */}
        <main
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-4 sm:px-10"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div key={currentSlide.id} className="transition-opacity duration-200">
            <SlideContentCard
              slide={currentSlide}
              identity={identity}
              onUpdateIdentity={setIdentity}
              onJumpToSlide={goToSlide}
            />
          </div>

          {/* Collapsible Speaker Notes Panel */}
          {showNotes && (
            <aside
              aria-label="Catatan Pembicara"
              className="mt-4 rounded-xl border border-amber-200/15 bg-[#090D18]/85 px-6 py-4"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold text-amber-200/90">Catatan Pembicara</p>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  Estimasi · {currentSlide.durationLabel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {currentSlide.speakerNotes}
              </p>
            </aside>
          )}
        </main>

        {/* Calm Bottom Presenter Controls */}
        <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-10">
          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOverview(true)}
              aria-label="Buka daftar semua slide"
              className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-slate-200 tabular-nums transition-colors hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <Grid2x2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>
                {String(currentIndex + 1).padStart(2, '0')} / {SLIDES.length}
              </span>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              disabled={currentIndex === SLIDES.length - 1}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-xs font-medium text-sky-100 transition-colors hover:bg-sky-300/20 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Presenter Utility Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((prev) => !prev)}
              onDoubleClick={() => {
                setTimerRunning(false);
                setRemainingSeconds(FIFTEEN_MINUTES_SEC);
              }}
              title="Klik untuk mulai/jeda timer 15 menit (klik ganda untuk reset)"
              className={`inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2 font-mono text-xs tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                remainingSeconds < 0
                  ? 'border-amber-300/40 bg-amber-300/10 text-amber-200'
                  : timerRunning
                    ? 'border-sky-300/30 bg-sky-300/10 text-sky-100'
                    : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-slate-200'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formatTimer(remainingSeconds)}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-xs text-slate-400 transition-colors hover:text-slate-200 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cetak PDF</span>
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-xs text-slate-400 transition-colors hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isFullscreen ? 'Keluar' : 'Layar Penuh'}</span>
            </button>
          </div>
        </footer>
      </div>

      {/* Slide Overview Jump Drawer */}
      {showOverview && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Daftar Semua Slide"
        >
          <div className="max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#090D18] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-base font-semibold text-slate-100">Semua Slide Presentasi</h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Pilih slide untuk langsung melompat · Pintasan keyboard: ← → Spasi · N Catatan · F
                  Layar Penuh
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                aria-label="Tutup daftar slide"
                className="rounded-lg border border-white/10 p-2 text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SLIDES.map((s, idx) => {
                const isCurrent = idx === currentIndex;
                const meta = SESSION_META[s.session];
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                      isCurrent
                        ? 'border-sky-300/45 bg-sky-300/10'
                        : 'border-white/10 bg-[#070B14] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span className={meta.accentText}>{s.sessionLabel}</span>
                      <span className="font-mono tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-slate-100">{s.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{s.pointLabel}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Print / Export PDF Deck */}
      <div className="print-only-deck hidden">
        {SLIDES.map((slide) => (
          <section key={slide.id} className="print-slide-page p-6">
            <SlideContentCard
              slide={slide}
              identity={identity}
              onUpdateIdentity={setIdentity}
              onJumpToSlide={goToSlide}
              isPrint
            />
            <div className="mt-4 rounded-xl border border-white/15 bg-[#090D18] p-4">
              <p className="text-xs font-semibold text-amber-200">
                Catatan Pembicara · Slide {slide.id} / {SLIDES.length}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">{slide.speakerNotes}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
