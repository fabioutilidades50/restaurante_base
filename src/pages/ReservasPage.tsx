import { useState } from 'react';
import { BUSINESS } from '../config/business';
import { useConsent } from '../context/ConsentContext';
import type { BookingExperience } from '../types/business';
import { buildReservationMessage, buildWhatsAppUrl } from '../utils/booking';
import type { OpenStatus } from '../utils/hours';

interface ReservasPageProps {
  openStatus: OpenStatus;
  onOpenReserve: (
    experience?: BookingExperience,
    prefillNotes?: string,
    initialGuests?: string,
  ) => void;
}

export function ReservasPage({ openStatus, onOpenReserve }: ReservasPageProps) {
  const [viewMode, setViewMode] = useState<'mapa' | 'sala'>('mapa');
  const [openFaqId, setOpenFaqId] = useState<string | null>(BUSINESS.faq[0]?.id ?? null);
  const { consent, enableMaps, openPreferences } = useConsent();

  const whatsAppUrl = buildWhatsAppUrl(
    BUSINESS.contact.whatsappDigits,
    buildReservationMessage(
      {
        guests: BUSINESS.ui.modalGuestOptions[0] ?? '2',
        experience: 'carta',
        period: 'jantar',
      },
      BUSINESS.bookingTemplates,
    ),
  );

  return (
    <>
      {/* Split: Mapa (RGPD-gated) / Sala à esquerda, Info & Horários à direita */}
      <section className="pt-24 lg:pt-28 pb-12 bg-[var(--abyss)]">
        <div className="container-editorial">
          <div className="rounded-2xl overflow-hidden border border-[var(--line-light)] grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
            {/* Left Panel */}
            <div className="lg:col-span-6 relative bg-[var(--slate)] border-b lg:border-b-0 lg:border-r border-[var(--line-light)] flex flex-col min-h-[400px]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line-light)] px-5 py-3.5 bg-[var(--abyss)]">
                <p className="eyebrow text-[var(--gold-on-dark)]">
                  {BUSINESS.location.city} · {BUSINESS.location.lat}, {BUSINESS.location.lng}
                </p>

                <div className="flex items-center gap-2">
                  {viewMode === 'mapa' && consent.maps && (
                    <button
                      type="button"
                      onClick={openPreferences}
                      className="rounded-full border border-[var(--line-light)] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--muted-on-dark)] hover:text-[var(--gold-on-dark)] hover:border-[var(--gold-on-dark)] cursor-pointer transition-colors"
                    >
                      {BUSINESS.ui.footerManageCookies}
                    </button>
                  )}

                  <div className="flex rounded-full border border-[var(--line-light)] p-0.5 bg-[var(--slate)]">
                    <button
                      type="button"
                      aria-pressed={viewMode === 'mapa'}
                      onClick={() => setViewMode('mapa')}
                      className={`rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                        viewMode === 'mapa'
                          ? 'bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                          : 'text-[var(--muted-on-dark)] hover:text-[var(--limestone)]'
                      }`}
                    >
                      {BUSINESS.ui.reservasToggleMap}
                    </button>
                    <button
                      type="button"
                      aria-pressed={viewMode === 'sala'}
                      onClick={() => setViewMode('sala')}
                      className={`rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                        viewMode === 'sala'
                          ? 'bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                          : 'text-[var(--muted-on-dark)] hover:text-[var(--limestone)]'
                      }`}
                    >
                      {BUSINESS.ui.reservasToggleRoom}
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative flex-1 min-h-[360px]">
                {viewMode === 'sala' ? (
                  <img
                    src={BUSINESS.location.roomImage.src}
                    alt={BUSINESS.location.roomImage.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : consent.maps ? (
                  <iframe
                    title={BUSINESS.ui.reservasMapConsentTitle}
                    src={BUSINESS.location.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="map-editorial-filter absolute inset-0 h-full w-full border-0"
                  />
                ) : (
                  <div className="h-full min-h-[360px] bg-[var(--stage)] p-8 sm:p-12 flex flex-col justify-center items-start gap-5">
                    <p className="eyebrow text-[var(--gold-on-dark)]">
                      {BUSINESS.ui.reservasMapConsentTitle}
                    </p>
                    <p className="max-w-[44ch] text-[16px] leading-[1.7] text-[var(--muted-on-dark)]">
                      {BUSINESS.ui.reservasMapConsentBody}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button type="button" onClick={enableMaps} className="btn btn-wine">
                        <span>{BUSINESS.ui.reservasMapConsentButton}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                      <a
                        href={BUSINESS.location.googleMapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="seta text-[var(--gold-on-dark)] hover:text-[var(--limestone)]"
                      >
                        {BUSINESS.ui.reservasMapExternalLabel}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Sunlit Limestone */}
            <div
              data-surface="light"
              className="surface-light lg:col-span-6 bg-[var(--limestone)] text-[var(--ink)] p-8 sm:p-10 lg:p-14 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line-dark)] pb-5">
                  <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.ui.reservasEyebrow}</p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-[var(--sand)] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em]">
                    <span
                      aria-hidden="true"
                      className="status-pill-dot"
                      style={{
                        backgroundColor: openStatus.isOpen
                          ? 'var(--olive-dark)'
                          : 'var(--wine-dark)',
                      }}
                    />
                    <span className="font-semibold text-[var(--ink)]">{openStatus.headline}</span>
                    <span className="text-[var(--muted)]">
                      {BUSINESS.hours.statusCopy.joiner.trim()} {openStatus.detail}
                    </span>
                  </div>
                </div>

                <h1 className="mt-6 font-display text-[clamp(34px,4.2vw,54px)] text-[var(--ink)]">
                  {BUSINESS.ui.reservasTitle}
                </h1>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 rounded-2xl border border-[var(--line-dark)] bg-[var(--sand)] p-6">
                  <div>
                    <p className="eyebrow text-[var(--gold-dark)]">
                      {BUSINESS.ui.reservasAddressLabel}
                    </p>
                    <p className="mt-2 text-[15px] text-[var(--ink)]">
                      {BUSINESS.location.street}
                      <br />
                      {BUSINESS.location.postalCode} {BUSINESS.location.city},{' '}
                      {BUSINESS.location.country}
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-[var(--gold-dark)]">
                      {BUSINESS.ui.reservasContactLabel}
                    </p>
                    <div className="mt-2 space-y-1 text-[15px]">
                      <a
                        href={BUSINESS.contact.phoneHref}
                        className="block font-medium text-[var(--ink)] hover:text-[var(--wine-dark)] no-underline"
                      >
                        {BUSINESS.contact.phoneDisplay}
                      </a>
                      <a
                        href={`mailto:${BUSINESS.contact.email}`}
                        className="block text-[var(--muted)] hover:text-[var(--ink)] no-underline"
                      >
                        {BUSINESS.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours Table */}
                <div className="mt-8">
                  <p className="eyebrow text-[var(--muted)] mb-3">
                    {BUSINESS.ui.reservasHoursLabel}
                  </p>
                  <div className="divide-y divide-[var(--line-dark)] border-y border-[var(--line-dark)]">
                    {BUSINESS.hours.schedule.map((day) => {
                      const isToday = day.weekdayIndex === openStatus.todayWeekdayIndex;
                      return (
                        <div
                          key={day.weekdayIndex}
                          className={`py-2.5 flex items-center justify-between gap-4 text-sm ${
                            isToday ? 'font-semibold text-[var(--ink)]' : 'text-[var(--muted)]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span>{day.dayLabel}</span>
                            {isToday && (
                              <span className="rounded-full border border-[var(--wine-dark)] bg-[var(--sand)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wine-dark)]">
                                {BUSINESS.ui.reservasTodayBadge}
                              </span>
                            )}
                          </span>
                          <span className="text-[var(--ink)]">
                            {day.closed
                              ? day.closedLabel
                              : day.shifts.map((s) => `${s.open} – ${s.close}`).join(' · ')}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => onOpenReserve('carta')}
                  className="btn btn-wine flex-1"
                >
                  <span>{BUSINESS.ui.reservasBookCta}</span>
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-dark flex-1"
                >
                  <span>{BUSINESS.ui.reservasWhatsAppCta}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Practical Blocks */}
      <section className="bg-[var(--slate)] text-[var(--limestone)] py-20 md:py-24 border-t border-[var(--line-light)]">
        <div className="container-editorial">
          <div className="pb-12 border-b border-[var(--line-light)]">
            <p className="eyebrow text-[var(--gold-on-dark)]">
              {BUSINESS.ui.reservasPracticalEyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,56px)] text-[var(--limestone)]">
              {BUSINESS.ui.reservasPracticalTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.practicalInfo.map((block) => (
              <article
                key={block.index}
                className="rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/55 p-7"
              >
                <span className="eyebrow text-[var(--wine-on-dark)]">{block.index}</span>
                <h3 className="mt-3 font-display text-3xl text-[var(--limestone)]">
                  {block.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--muted-on-dark)]">
                  {block.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion in Warm Sand */}
      <section
        data-surface="light"
        className="surface-light bg-[var(--sand)] text-[var(--ink)] py-20 md:py-24 border-t border-[var(--line-dark)]"
      >
        <div className="container-editorial max-w-[960px]">
          <div className="pb-10">
            <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.ui.reservasFaqEyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(34px,4.2vw,56px)] text-[var(--ink)]">
              {BUSINESS.ui.reservasFaqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {BUSINESS.faq.map((item) => {
              const expanded = openFaqId === item.id;
              const panelId = `${item.id}-panel`;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--line-dark)] bg-[var(--limestone)] px-6"
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqId(expanded ? null : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer"
                  >
                    <span className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xl font-normal text-[var(--wine-dark)] shrink-0"
                    >
                      {expanded ? '−' : '+'}
                    </span>
                  </button>
                  {expanded && (
                    <div id={panelId} className="pb-6 pr-8 text-[16px] leading-[1.7] text-[var(--muted)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
