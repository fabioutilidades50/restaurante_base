import { useEffect, useRef, useState } from 'react';
import { BUSINESS } from '../config/business';
import type { BookingExperience, BookingPeriod } from '../types/business';
import { buildReservationMessage, buildWhatsAppUrl } from '../utils/booking';
import { getLisbonTodayIsoDate } from '../utils/hours';

interface ReservationModalProps {
  isOpen: boolean;
  initialExperience: BookingExperience;
  initialGuests?: string;
  initialNotes?: string;
  onClose: () => void;
}

export function ReservationModal({
  isOpen,
  initialExperience,
  initialGuests,
  initialNotes = '',
  onClose,
}: ReservationModalProps) {
  const defaultGuest = BUSINESS.ui.modalGuestOptions[0] ?? '2';
  const [guests, setGuests] = useState(initialGuests ?? defaultGuest);
  const [experience, setExperience] = useState<BookingExperience>(initialExperience);
  const [period, setPeriod] = useState<BookingPeriod>('jantar');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState(initialNotes);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setGuests(initialGuests ?? defaultGuest);
      setExperience(initialExperience);
      setNotes(initialNotes);
      setDate('');
    }
  }, [isOpen, initialGuests, defaultGuest, initialExperience, initialNotes]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current?.isConnected) {
        previousFocusRef.current.focus();
      } else {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const minIsoDate = getLisbonTodayIsoDate(new Date(), BUSINESS.location.timeZone);

  const message = buildReservationMessage(
    { guests, experience, period, date, notes },
    BUSINESS.bookingTemplates,
  );
  const whatsAppHref = buildWhatsAppUrl(BUSINESS.contact.whatsappDigits, message);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
        className="w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)] p-6 sm:p-10 text-[var(--limestone)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line-light)] pb-5">
          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.modalEyebrow}</p>
            <h2
              id="reservation-modal-title"
              className="mt-2 font-display text-3xl sm:text-4xl text-[var(--limestone)]"
            >
              {BUSINESS.ui.modalTitle}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label={BUSINESS.ui.modalCloseLabel}
            onClick={onClose}
            className="rounded-full border border-[var(--line-light)] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[var(--limestone)] hover:border-[var(--gold-on-dark)] hover:text-[var(--gold-on-dark)] cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Number of guests */}
          <div>
            <p className="eyebrow text-[var(--muted-on-dark)]">{BUSINESS.ui.modalGuestsLabel}</p>
            <div className="mt-2.5 grid grid-cols-6 gap-2">
              {BUSINESS.ui.modalGuestOptions.map((opt) => {
                const selected = guests === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setGuests(opt)}
                    className={`rounded-xl border py-3 text-sm font-medium cursor-pointer transition-colors ${
                      selected
                        ? 'border-[var(--gold-on-dark)] bg-[var(--wine)] text-[var(--limestone)]'
                        : 'border-[var(--line-light)] bg-[var(--slate)]/60 text-[var(--limestone)] hover:border-[var(--gold-on-dark)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Experience */}
          <div>
            <p className="eyebrow text-[var(--muted-on-dark)]">
              {BUSINESS.ui.modalExperienceLabel}
            </p>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUSINESS.ui.modalExperienceOptions.map((opt) => {
                const selected = experience === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setExperience(opt.value)}
                    className={`rounded-xl border p-4 text-left cursor-pointer transition-colors ${
                      selected
                        ? 'border-[var(--gold-on-dark)] bg-[var(--wine)] text-[var(--limestone)]'
                        : 'border-[var(--line-light)] bg-[var(--slate)]/60 text-[var(--limestone)] hover:border-[var(--gold-on-dark)]'
                    }`}
                  >
                    <span className="block text-sm font-medium uppercase tracking-[0.12em]">
                      {opt.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        selected ? 'text-[var(--muted-on-wine)]' : 'text-[var(--muted-on-dark)]'
                      }`}
                    >
                      {opt.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Period */}
          <div>
            <p className="eyebrow text-[var(--muted-on-dark)]">{BUSINESS.ui.modalPeriodLabel}</p>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BUSINESS.ui.modalPeriodOptions.map((opt) => {
                const selected = period === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPeriod(opt.value)}
                    className={`rounded-xl border p-4 text-left cursor-pointer transition-colors ${
                      selected
                        ? 'border-[var(--gold-on-dark)] bg-[var(--wine)] text-[var(--limestone)]'
                        : 'border-[var(--line-light)] bg-[var(--slate)]/60 text-[var(--limestone)] hover:border-[var(--gold-on-dark)]'
                    }`}
                  >
                    <span className="block text-sm font-medium uppercase tracking-[0.12em]">
                      {opt.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        selected ? 'text-[var(--muted-on-wine)]' : 'text-[var(--muted-on-dark)]'
                      }`}
                    >
                      {opt.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Date & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label htmlFor="reservation-date" className="block">
              <span className="eyebrow text-[var(--muted-on-dark)]">
                {BUSINESS.ui.modalDateLabel}
              </span>
              <input
                id="reservation-date"
                name="reservationDate"
                type="date"
                min={minIsoDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="date-input-dark mt-2 w-full rounded-xl border border-[var(--line-light)] bg-[var(--slate)] px-3.5 py-2.5 text-sm text-[var(--limestone)]"
              />
            </label>
            <label htmlFor="reservation-notes" className="block">
              <span className="eyebrow text-[var(--muted-on-dark)]">
                {BUSINESS.ui.modalNotesLabel}
              </span>
              <input
                id="reservation-notes"
                name="reservationNotes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={BUSINESS.ui.modalNotesPlaceholder}
                className="mt-2 w-full rounded-xl border border-[var(--line-light)] bg-[var(--slate)] px-3.5 py-2.5 text-sm text-[var(--limestone)] placeholder:text-[var(--muted-on-dark)]/60"
              />
            </label>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--line-light)] flex flex-col sm:flex-row gap-3">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wine flex-1"
          >
            <span>{BUSINESS.ui.modalWhatsAppCta}</span>
            <span aria-hidden="true">↗</span>
          </a>

          <a
            href={BUSINESS.contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light flex-1"
          >
            <span>{BUSINESS.ui.modalExternalCta}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <p className="mt-4 text-xs text-[var(--muted-on-dark)]">{BUSINESS.ui.modalCancelNote}</p>
      </div>
    </div>
  );
}
