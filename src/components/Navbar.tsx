import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '../config/business';
import { withBase } from '../hooks/useRouter';
import type { RoutePath } from '../types/business';
import type { OpenStatus } from '../utils/hours';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath) => void;
  onOpenReserve: () => void;
  openStatus: OpenStatus;
  isModalOpen: boolean;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (open: boolean) => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  onOpenReserve,
  openStatus,
  isModalOpen,
  isMobileNavOpen,
  setIsMobileNavOpen,
}: NavbarProps) {
  const [isTransparent, setIsTransparent] = useState(currentRoute === '/');
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsHidden(false);
    lastScrollY.current = window.scrollY;
  }, [currentRoute]);

  useEffect(() => {
    const evaluateScroll = () => {
      const y = window.scrollY;
      const heroEl = document.getElementById('hero-section');
      const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;

      const overHero = currentRoute === '/' && heroBottom > 80;
      setIsTransparent(overHero);

      if (window.innerWidth >= 1024 && isMobileNavOpen) {
        setIsMobileNavOpen(false);
      }

      if (isModalOpen || isMobileNavOpen) {
        setIsHidden(false);
        lastScrollY.current = y;
        return;
      }

      const delta = y - lastScrollY.current;
      if (y <= 120) {
        setIsHidden(false);
      } else if (delta > 4) {
        setIsHidden(true);
      } else if (delta < -4) {
        setIsHidden(false);
      }
      lastScrollY.current = y;
    };

    evaluateScroll();
    window.addEventListener('scroll', evaluateScroll, { passive: true });
    window.addEventListener('resize', evaluateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluateScroll);
      window.removeEventListener('resize', evaluateScroll);
    };
  }, [currentRoute, isModalOpen, isMobileNavOpen, setIsMobileNavOpen]);

  useEffect(() => {
    const node = navRef.current;
    if (!node) return;
    const onFocusIn = () => setIsHidden(false);
    node.addEventListener('focusin', onFocusIn);
    return () => node.removeEventListener('focusin', onFocusIn);
  }, []);

  useEffect(() => {
    if (!isMobileNavOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileNavOpen, setIsMobileNavOpen]);

  const handleNavClick = (route: RoutePath) => {
    setIsMobileNavOpen(false);
    onNavigate(route);
  };

  return (
    <>
      {isMobileNavOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsMobileNavOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-black/55"
        />
      )}
      <header
      ref={navRef}
      className={`navbar-shell fixed top-0 left-0 right-0 z-40 ${
        !isTransparent && !isMobileNavOpen ? 'lg:pt-3 lg:px-4' : ''
      } ${isHidden ? 'navbar-hidden' : ''}`}
    >
      <div
        className={`transition-all duration-300 ${
          isTransparent && !isMobileNavOpen
            ? 'navbar-transparent'
            : isMobileNavOpen
              ? 'navbar-solid'
              : 'navbar-solid navbar-capsule'
        }`}
      >
        <div className="container-editorial flex h-16 lg:h-18 items-center justify-between gap-2 sm:gap-4">
          <a
            href={withBase('/')}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="font-display text-xl sm:text-2xl tracking-[-0.02em] text-[var(--limestone)] no-underline whitespace-nowrap shrink-0"
          >
            {BUSINESS.brand.name}
          </a>

          <nav
            aria-label={BUSINESS.ui.navAriaLabel}
            className="hidden lg:flex items-center gap-8"
          >
            {BUSINESS.navigation.map((item) => (
              <a
                key={item.route}
                href={withBase(item.route)}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.route);
                }}
                className="nav-link whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-[var(--line-light)] bg-[var(--slate)]/75 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[var(--muted-on-dark)] whitespace-nowrap">
              <span
                aria-hidden="true"
                className="status-pill-dot"
                style={{
                  backgroundColor: openStatus.isOpen
                    ? 'var(--olive-on-dark)'
                    : 'var(--wine-on-dark)',
                }}
              />
              <span className="text-[var(--limestone)] font-medium">{openStatus.headline}</span>
              <span aria-hidden="true">{BUSINESS.hours.statusCopy.joiner.trim()}</span>
              <span>{openStatus.detail}</span>
            </div>

            <button
              type="button"
              onClick={onOpenReserve}
              className="rounded-full border border-[var(--wine)] bg-[var(--wine)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--limestone)] transition-colors hover:bg-[var(--wine-hover)] hover:border-[var(--gold-on-dark)] cursor-pointer whitespace-nowrap"
            >
              {BUSINESS.ui.navReserveCta}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--line-light)] bg-[var(--slate)]/75 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[var(--limestone)] whitespace-nowrap">
              <span
                aria-hidden="true"
                className="status-pill-dot"
                style={{
                  backgroundColor: openStatus.isOpen
                    ? 'var(--olive-on-dark)'
                    : 'var(--wine-on-dark)',
                }}
              />
              <span className="max-w-[110px] truncate sm:max-w-none">{openStatus.headline}</span>
            </span>

            <button
              type="button"
              aria-expanded={isMobileNavOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                isMobileNavOpen
                  ? BUSINESS.ui.menuToggleCloseLabel
                  : BUSINESS.ui.menuToggleOpenLabel
              }
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="rounded-full border border-[var(--line-light)] px-3 sm:px-3.5 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[var(--limestone)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isMobileNavOpen
                ? BUSINESS.ui.menuToggleCloseLabel
                : BUSINESS.ui.menuToggleOpenLabel}
            </button>
          </div>
        </div>

        {isMobileNavOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-[var(--line-light)] bg-[var(--abyss)] px-5 py-6"
          >
            <div className="flex flex-col divide-y divide-[var(--line-light)]">
              {BUSINESS.navigation.map((item) => (
                <a
                  key={item.route}
                  href={withBase(item.route)}
                  aria-current={currentRoute === item.route ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.route);
                  }}
                  className="py-4 font-display text-3xl text-[var(--limestone)] no-underline flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  {currentRoute === item.route && (
                    <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[var(--gold-on-dark)]">
                      ●
                    </span>
                  )}
                </a>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--line-light)] flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--muted-on-dark)]">
                <span
                  aria-hidden="true"
                  className="status-pill-dot"
                  style={{
                    backgroundColor: openStatus.isOpen
                      ? 'var(--olive-on-dark)'
                      : 'var(--wine-on-dark)',
                  }}
                />
                <span className="text-[var(--limestone)]">{openStatus.headline}</span>
                <span>{BUSINESS.hours.statusCopy.joiner.trim()}</span>
                <span>{openStatus.detail}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsMobileNavOpen(false);
                  onOpenReserve();
                }}
                className="btn btn-wine w-full"
              >
                <span>{BUSINESS.ui.heroReserveLabel}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
    </>
  );
}
