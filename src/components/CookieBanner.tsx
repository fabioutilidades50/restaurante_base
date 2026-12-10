import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '../config/business';
import { useConsent } from '../context/ConsentContext';
import { withBase } from '../hooks/useRouter';
import type { RoutePath } from '../types/business';

interface CookieBannerProps {
  onNavigate: (route: RoutePath) => void;
}

export function CookieBanner({ onNavigate }: CookieBannerProps) {
  const {
    consent,
    showBanner,
    showPreferences,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useConsent();

  const [mapsDraft, setMapsDraft] = useState(consent.maps);
  const closePrefsRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMapsDraft(consent.maps);
  }, [consent.maps, showPreferences]);

  useEffect(() => {
    if (!showPreferences) return;
    window.requestAnimationFrame(() => closePrefsRef.current?.focus());
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePreferences();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPreferences, closePreferences]);

  if (!showBanner && !showPreferences) return null;

  return (
    <aside
      aria-label={BUSINESS.ui.cookieBannerTitle}
      className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] overflow-y-auto border-t lg:border lg:mx-6 lg:mb-4 lg:rounded-2xl border-[var(--line-light)] bg-[var(--abyss)]/96 backdrop-blur-md text-[var(--limestone)]"
    >
      <div className="container-editorial py-5 md:py-6">
        {showPreferences ? (
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--line-light)] pb-4">
              <p className="eyebrow text-[var(--gold-on-dark)]">
                {BUSINESS.ui.cookiePrefsTitle}
              </p>
              <button
                ref={closePrefsRef}
                type="button"
                onClick={closePreferences}
                className="rounded-full border border-[var(--line-light)] px-3.5 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--limestone)] hover:border-[var(--gold-on-dark)] cursor-pointer"
              >
                {BUSINESS.ui.cookieClosePrefs}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--line-light)] bg-[var(--slate)]/55 p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[var(--limestone)]">
                    {BUSINESS.ui.cookieEssentialTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted-on-dark)]">
                    {BUSINESS.ui.cookieEssentialDesc}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--line-light)] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--olive-on-dark)]">
                  {BUSINESS.ui.cookieEssentialState}
                </span>
              </div>

              <label
                htmlFor="consent-maps-toggle"
                className="rounded-xl border border-[var(--line-light)] bg-[var(--slate)]/55 p-4 flex items-start justify-between gap-4 cursor-pointer"
              >
                <div>
                  <span className="block text-sm font-medium text-[var(--limestone)]">
                    {BUSINESS.ui.cookieMapsTitle}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[var(--muted-on-dark)]">
                    {BUSINESS.ui.cookieMapsDesc}
                  </span>
                </div>
                <input
                  id="consent-maps-toggle"
                  name="consentMaps"
                  type="checkbox"
                  checked={mapsDraft}
                  onChange={(e) => setMapsDraft(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--wine)] cursor-pointer"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={rejectOptional}
                className="rounded-full border border-[var(--line-light)] px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--limestone)] hover:border-[var(--gold-on-dark)] cursor-pointer"
              >
                {BUSINESS.ui.cookieEssentialOnly}
              </button>
              <button
                type="button"
                onClick={() => savePreferences(mapsDraft)}
                className="rounded-full border border-[var(--wine)] bg-[var(--wine)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--limestone)] hover:bg-[var(--wine-hover)] cursor-pointer"
              >
                {BUSINESS.ui.cookieSavePrefs}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="max-w-[68ch]">
              <p className="eyebrow text-[var(--gold-on-dark)]">
                {BUSINESS.ui.cookieBannerTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-on-dark)]">
                {BUSINESS.ui.cookieBannerBody}{' '}
                <a
                  href={withBase('/cookies')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/cookies');
                  }}
                  className="underline underline-offset-4 text-[var(--limestone)] hover:text-[var(--gold-on-dark)]"
                >
                  {BUSINESS.ui.cookiePolicyLinkLabel}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="rounded-full border border-[var(--line-light)] px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--limestone)] hover:border-[var(--gold-on-dark)] cursor-pointer"
              >
                {BUSINESS.ui.cookieSettings}
              </button>
              <button
                type="button"
                onClick={rejectOptional}
                className="rounded-full border border-[var(--line-light)] px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] text-[var(--limestone)] hover:border-[var(--gold-on-dark)] cursor-pointer"
              >
                {BUSINESS.ui.cookieEssentialOnly}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="rounded-full border border-[var(--wine)] bg-[var(--wine)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--limestone)] hover:bg-[var(--wine-hover)] cursor-pointer"
              >
                {BUSINESS.ui.cookieAcceptAll}
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
