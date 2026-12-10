import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '../config/business';
import type { OpenStatus } from '../utils/hours';

interface HeroAtelierProps {
  openStatus: OpenStatus;
  onOpenReserve: () => void;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  driftPhase: number;
}

export function HeroAtelier({ openStatus, onOpenReserve }: HeroAtelierProps) {
  const phases = BUSINESS.hero.phases;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Auto-advance chapters with fresh 7s window on manual selection
  useEffect(() => {
    if (reducedMotion || isPaused || isInteracting) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % phases.length);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isInteracting, isPaused, phases.length, reducedMotion]);

  // Subtle wood-fire ember motes on canvas (pauses off-screen / hidden / reduced motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section || reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const particles: EmberParticle[] = [];
    const COUNT = 22;

    const seedParticle = (startBottom: boolean): EmberParticle => ({
      x: Math.random() * Math.max(1, width),
      y: startBottom ? height + Math.random() * 40 : Math.random() * Math.max(1, height),
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.22 + Math.random() * 0.42),
      size: 1.1 + Math.random() * 1.9,
      alpha: 0.14 + Math.random() * 0.32,
      driftPhase: Math.random() * Math.PI * 2,
    });

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        for (let i = 0; i < COUNT; i += 1) {
          particles.push(seedParticle(false));
        }
      }
    };

    const draw = (time: number) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]!;
        p.x += p.vx + Math.sin(time * 0.0008 + p.driftPhase) * 0.18;
        p.y += p.vy;

        if (p.y < -12 || p.x < -20 || p.x > width + 20) {
          particles[i] = seedParticle(true);
          continue;
        }

        const fadeTop = Math.min(1, p.y / (height * 0.25));
        const alpha = p.alpha * fadeTop;
        ctx.fillStyle =
          i % 3 === 0 ? `rgba(255, 138, 101, ${alpha})` : `rgba(240, 188, 94, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (rafId === 0 && isVisible && !document.hidden) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const stop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.05 },
    );

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    observer.observe(section);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    start();

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;

    if (pointerRafRef.current !== null) return;
    pointerRafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--mx', nx.toFixed(3));
      el.style.setProperty('--my', ny.toFixed(3));
      pointerRafRef.current = null;
    });
  };

  const handlePointerLeave = () => {
    if (pointerRafRef.current !== null) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = null;
    }
    sectionRef.current?.style.setProperty('--mx', '0');
    sectionRef.current?.style.setProperty('--my', '0');
  };

  useEffect(() => {
    return () => {
      if (pointerRafRef.current !== null) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  const scrollToLookbook = () => {
    const target = document.getElementById('menus-lookbook');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const activePhase = phases[activeIndex] ?? phases[0]!;

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label={BUSINESS.brand.tagline}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[var(--abyss)] text-[var(--limestone)]"
    >
      {/* Full-Bleed Architectural Backdrop Stack with Curtain Wipe + Smooth Parallax */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="hero-parallax-layer absolute -inset-4">
          {phases.map((phase, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={phase.index}
                className={`absolute inset-0 ${isActive ? 'curtain-wipe-in z-[1]' : 'curtain-wipe-out z-0'}`}
              >
                <img
                  src={phase.image.src}
                  alt={phase.image.alt}
                  loading="eager"
                  className={`hero-img-scale h-full w-full object-cover ${
                    isActive ? 'scale-[1.02]' : 'scale-[1.09]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Atlantic chiaroscuro editorial veil for high-contrast WCAG AA typography */}
        <div
          className="absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(108deg, rgba(9,27,36,0.92) 0%, rgba(14,39,51,0.68) 48%, rgba(9,27,36,0.86) 100%), linear-gradient(180deg, rgba(9,27,36,0.62) 0%, rgba(14,39,51,0.16) 45%, rgba(9,27,36,0.90) 100%)',
          }}
        />
      </div>

      {/* Subtle Wood-Fire Ember Motes */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full"
        />
      )}

      {/* Top Metadata Bar below Navbar */}
      <div className="container-editorial relative z-10 pt-24 md:pt-28 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-light)] pb-4 text-[11px] uppercase tracking-[0.18em] text-[var(--muted-on-dark)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="text-[var(--gold-on-dark)] font-medium">
              {BUSINESS.hero.seasonLabel}
            </span>
            <span className="hidden sm:inline">{BUSINESS.hero.coordinatesLabel}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="lg:hidden inline-flex items-center gap-2 text-[var(--limestone)]">
              <span
                aria-hidden="true"
                className="status-pill-dot"
                style={{
                  backgroundColor: openStatus.isOpen
                    ? 'var(--olive-on-dark)'
                    : 'var(--wine-on-dark)',
                }}
              />
              {openStatus.headline}
            </span>
            <span className="tabular-nums text-[var(--gold-on-dark)] font-medium">
              {activePhase.index} / 0{phases.length}
            </span>
          </div>
        </div>
      </div>

      {/* Main 12-Column Editorial Composition (items-start prevents bottom-up vertical jumps) */}
      <div className="container-editorial relative z-10 pt-6 lg:pt-12 pb-8 grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
        {/* Left: Staggered Monumental Typography + Height-Locked Narrative + Dual CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <p className="eyebrow text-[var(--wine-on-dark)]">{activePhase.eyebrow}</p>
            <h1 className="mt-4 font-display text-[clamp(42px,6vw,90px)] text-[var(--limestone)]">
              {BUSINESS.hero.displayLines.map((line, idx) => (
                <span key={line} className="hero-line-mask">
                  <span
                    className={`hero-line-reveal ${
                      idx === 1 ? 'italic text-[var(--gold-on-dark)]' : ''
                    }`}
                    style={{ animationDelay: `${idx * 110}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* CSS Grid Overlay locks height to tallest phase so switching chapters never shifts layout */}
          <div className="grid border-l-2 border-[var(--wine-on-dark)] pl-5 max-w-[52ch]">
            {phases.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={phase.index}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                    isActive
                      ? 'opacity-100 visible'
                      : 'opacity-0 invisible pointer-events-none select-none'
                  }`}
                >
                  <p className="font-display text-2xl sm:text-3xl text-[var(--limestone)] leading-[1.15]">
                    {phase.headline}
                  </p>
                  <p className="mt-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[var(--muted-on-dark)]">
                    {phase.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button type="button" onClick={onOpenReserve} className="btn btn-wine">
              <span>{BUSINESS.ui.heroReserveLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={scrollToLookbook}
              className="btn btn-outline-light"
            >
              <span>{BUSINESS.ui.heroExploreMenusLabel}</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        {/* Right: Interactive 4-Chapter Curtain Selector & Height-Locked Technical Margin */}
        <div
          className="lg:col-span-5 rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/84 backdrop-blur-md p-5 sm:p-6"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsInteracting(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsInteracting(false);
          }}
          onFocusCapture={() => setIsInteracting(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsInteracting(false);
            }
          }}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line-light)] pb-3.5">
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.heroChapterLabel}</p>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="rounded-full border border-[var(--line-light)] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--muted-on-dark)] hover:text-[var(--gold-on-dark)] hover:border-[var(--gold-on-dark)] cursor-pointer transition-colors"
            >
              {isPaused ? BUSINESS.ui.heroAutoPlayResume : BUSINESS.ui.heroAutoPlayPause}
            </button>
          </div>

          <div
            role="group"
            aria-label={BUSINESS.ui.heroStepsAriaLabel}
            className="divide-y divide-[var(--line-light)]"
          >
            {phases.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={phase.index}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="relative w-full py-3.5 text-left cursor-pointer group transition-colors"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`step-dot transition-all duration-200 ${
                          isActive ? 'opacity-100 scale-100' : 'opacity-25 scale-75'
                        }`}
                      />
                      <span
                        className={`text-xs uppercase tracking-[0.18em] ${
                          isActive
                            ? 'text-[var(--limestone)] font-medium'
                            : 'text-[var(--muted-on-dark)] group-hover:text-[var(--limestone)]'
                        }`}
                      >
                        {phase.index} · {phase.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`text-xs transition-transform duration-300 ${
                        isActive
                          ? 'text-[var(--wine-on-dark)] translate-x-0'
                          : 'text-[var(--muted-on-dark)] group-hover:translate-x-1'
                      }`}
                    >
                      →
                    </span>
                  </div>

                  {/* Absolute zero-flow progress bar slot: never changes button height */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden"
                  >
                    {isActive && !reducedMotion && !isPaused && !isInteracting && (
                      <div key={activeIndex} className="chapter-progress-bar" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Height-Locked Active Chapter Technical Specs (CSS Grid Overlay) */}
          <div className="mt-2 pt-4 border-t border-[var(--line-light)] grid">
            {phases.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <dl
                  key={phase.index}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5 transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100 visible'
                      : 'opacity-0 invisible pointer-events-none select-none'
                  }`}
                >
                  <div>
                    <dt className="eyebrow text-[var(--wine-on-dark)]">
                      {phase.specs.produtoLabel}
                    </dt>
                    <dd className="mt-1 text-[13px] leading-snug text-[var(--limestone)]">
                      {phase.specs.produto}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[var(--wine-on-dark)]">
                      {phase.specs.tecnicaLabel}
                    </dt>
                    <dd className="mt-1 text-[13px] leading-snug text-[var(--limestone)]">
                      {phase.specs.tecnica}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[var(--wine-on-dark)]">
                      {phase.specs.harmonizacaoLabel}
                    </dt>
                    <dd className="mt-1 text-[13px] leading-snug text-[var(--limestone)]">
                      {phase.specs.harmonizacao}
                    </dd>
                  </div>
                </dl>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom hairline scroll prompt */}
      <div className="container-editorial relative z-10 pb-5">
        <div className="flex items-center justify-between border-t border-[var(--line-light)] pt-3.5 text-[11px] uppercase tracking-[0.2em] text-[var(--muted-on-dark)]">
          <span>{BUSINESS.brand.tagline}</span>
          <a
            href="#apresentacao"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById('apresentacao')
                ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
            }}
            className="text-[var(--limestone)] hover:text-[var(--wine-on-dark)] no-underline transition-colors"
          >
            {BUSINESS.ui.heroSkipLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
