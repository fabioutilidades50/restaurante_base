import { BUSINESS } from '../config/business';
import { useConsent } from '../context/ConsentContext';
import { withBase } from '../hooks/useRouter';
import type { RoutePath } from '../types/business';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { openPreferences } = useConsent();

  return (
    <footer className="bg-[var(--abyss)] text-[var(--limestone)] border-t border-[var(--line-light)] pt-16 pb-20 md:pb-12">
      <div className="container-editorial">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">
              {BUSINESS.ui.footerAddressHeading}
            </p>
            <p className="mt-4 text-sm text-[var(--limestone)] font-medium">{BUSINESS.brand.name}</p>
            <p className="mt-1 text-sm text-[var(--muted-on-dark)]">
              {BUSINESS.location.street}
              <br />
              {BUSINESS.location.postalCode} {BUSINESS.location.city}
            </p>
            <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[var(--wine-on-dark)]">
              {BUSINESS.brand.tagline}
            </p>
          </div>

          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.footerNavHeading}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUSINESS.navigation.map((item) => (
                <li key={item.route}>
                  <a
                    href={withBase(item.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[var(--limestone)] hover:text-[var(--gold-on-dark)] no-underline transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.footerHoursHeading}</p>
            <div className="mt-4 space-y-2 text-sm text-[var(--muted-on-dark)]">
              {BUSINESS.hours.schedule.map((day) => (
                <div key={day.weekdayIndex} className="flex justify-between gap-4">
                  <span>{day.shortLabel}</span>
                  <span className="text-[var(--limestone)]">
                    {day.closed
                      ? day.closedLabel
                      : day.shifts.map((s) => `${s.open}–${s.close}`).join(' / ')}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--line-light)] space-y-1 text-sm">
              <a
                href={BUSINESS.contact.phoneHref}
                className="block text-[var(--limestone)] hover:text-[var(--gold-on-dark)] no-underline"
              >
                {BUSINESS.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${BUSINESS.contact.email}`}
                className="block text-[var(--muted-on-dark)] hover:text-[var(--limestone)] no-underline"
              >
                {BUSINESS.contact.email}
              </a>
            </div>
          </div>

          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.footerLegalHeading}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {BUSINESS.legalLinks.map((item) => (
                <li key={item.route}>
                  <a
                    href={withBase(item.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route);
                    }}
                    className="text-[var(--muted-on-dark)] hover:text-[var(--limestone)] no-underline transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS.legalEntity.complaintBookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--limestone)] hover:text-[var(--gold-on-dark)] no-underline transition-colors"
                >
                  {BUSINESS.ui.footerComplaintBookLabel} ↗
                </a>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={openPreferences}
                  className="rounded-full border border-[var(--line-light)] px-3.5 py-1 text-[11px] uppercase tracking-[0.14em] text-[var(--gold-on-dark)] hover:border-[var(--gold-on-dark)] hover:text-[var(--limestone)] cursor-pointer transition-colors"
                >
                  {BUSINESS.ui.footerManageCookies}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Footer Wordmark over 1px hairline */}
        <div className="footer-wordmark-wrap pt-4 pb-3">
          <p className="footer-wordmark" aria-hidden="true">
            {BUSINESS.brand.wordmark}
          </p>
        </div>

        <div className="border-t border-[var(--line-light)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--muted-on-dark)]">
          <p>
            {BUSINESS.ui.footerEntityPrefix} {BUSINESS.legalEntity.companyName} ·{' '}
            {BUSINESS.ui.footerNipcLabel} {BUSINESS.legalEntity.nipc}
          </p>
          <p>
            {BUSINESS.location.city}, {BUSINESS.location.country} · {BUSINESS.brand.priceRange}
          </p>
        </div>
      </div>
    </footer>
  );
}
