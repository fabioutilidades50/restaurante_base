import { useState } from 'react';
import { BUSINESS } from '../config/business';
import type { BookingExperience, GalleryFilterKey } from '../types/business';

interface AmbientePageProps {
  onOpenReserve: (
    experience?: BookingExperience,
    prefillNotes?: string,
    initialGuests?: string,
  ) => void;
}

export function AmbientePage({ onOpenReserve }: AmbientePageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilterKey>('Todos');

  const items = BUSINESS.gallery.filter(
    (item) => activeFilter === 'Todos' || item.category === activeFilter,
  );

  return (
    <>
      {/* Dark Atlantic Header + Pill Gallery Filter */}
      <section className="bg-[var(--abyss)] text-[var(--limestone)] pt-32 pb-20 border-b border-[var(--line-light)]">
        <div className="container-editorial">
          <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.ambienteEyebrow}</p>
          <h1 className="mt-3 font-display text-[clamp(44px,6vw,84px)] text-[var(--limestone)]">
            {BUSINESS.ui.ambienteTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-[var(--muted-on-dark)]">
            {BUSINESS.ui.ambienteSubtitle}
          </p>

          <div
            role="group"
            aria-label={BUSINESS.ui.ambienteEyebrow}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {BUSINESS.ui.ambienteFilters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    active
                      ? 'border-[var(--wine)] bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                      : 'border-[var(--line-light)] bg-[var(--slate)]/50 text-[var(--muted-on-dark)] hover:text-[var(--gold-on-dark)] hover:border-[var(--gold-on-dark)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col rounded-2xl border border-[var(--line-light)] bg-[var(--slate)]/45 p-4"
              >
                <div className="photo-frame border border-[var(--line-light)]">
                  <img src={item.image.src} alt={item.image.alt} loading="lazy" />
                </div>

                <div className="mt-5 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="eyebrow text-[var(--wine-on-dark)]">{item.category}</p>
                    <h2 className="mt-2 font-display text-3xl text-[var(--limestone)]">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-[1.65] text-[var(--muted-on-dark)]">
                      {item.caption}
                    </p>
                  </div>

                  <dl className="mt-5 pt-4 border-t border-[var(--line-light)] space-y-2 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="uppercase tracking-[0.14em] text-[var(--gold-on-dark)]">
                        {BUSINESS.ui.ambienteOriginLabel}
                      </dt>
                      <dd className="text-right text-[var(--limestone)]">{item.origin}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="uppercase tracking-[0.14em] text-[var(--gold-on-dark)]">
                        {BUSINESS.ui.ambientePairingLabel}
                      </dt>
                      <dd className="text-right text-[var(--limestone)]">{item.pairing}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Calcário Solar: Produtores do Oeste */}
      <section
        data-surface="light"
        className="surface-light bg-[var(--limestone)] text-[var(--ink)] py-20 md:py-24"
      >
        <div className="container-editorial">
          <div className="pb-12 border-b border-[var(--line-dark)]">
            <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.ui.producersEyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--ink)]">
              {BUSINESS.ui.producersTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.producers.map((producer) => (
              <article
                key={producer.index}
                className="rounded-2xl border border-[var(--line-dark)] bg-[var(--sand)] p-7"
              >
                <span className="eyebrow text-[var(--wine-dark)]">{producer.index}</span>
                <h3 className="mt-3 font-display text-3xl text-[var(--ink)]">
                  {producer.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--muted)]">
                  {producer.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slate Atlântico: Ocasiões & Grupos */}
      <section className="bg-[var(--slate)] text-[var(--limestone)] py-20 md:py-24 border-t border-[var(--line-light)]">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div>
              <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.occasionsEyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--limestone)]">
                {BUSINESS.ui.occasionsTitle}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenReserve(
                  'degustacao',
                  BUSINESS.occasions[1]?.occasion,
                  BUSINESS.occasions[1]?.defaultGuests,
                )
              }
              className="btn btn-wine"
            >
              <span>{BUSINESS.ui.occasionsCta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Mobile Stacked Editorial Cards (< md) */}
          <div className="md:hidden space-y-4">
            {BUSINESS.occasions.map((row) => (
              <article
                key={row.occasion}
                className="rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/65 p-5 space-y-3"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl text-[var(--limestone)]">{row.occasion}</h3>
                  <span className="text-xs uppercase tracking-[0.14em] text-[var(--gold-on-dark)] shrink-0">
                    {row.capacity}
                  </span>
                </div>
                <p className="text-sm text-[var(--muted-on-dark)]">{row.format}</p>
                <div className="flex items-center justify-between gap-4 pt-1 text-xs">
                  <span className="text-[var(--muted-on-dark)]">{row.leadTime}</span>
                  <span className="font-semibold text-[var(--gold-on-dark)]">{row.priceNote}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenReserve(
                      row.defaultGuests === '6' ? 'degustacao' : 'carta',
                      row.occasion,
                      row.defaultGuests,
                    )
                  }
                  className="seta text-[var(--wine-on-dark)] hover:text-[var(--gold-on-dark)] pt-1"
                >
                  <span>{BUSINESS.ui.occasionsReserveRowCta}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>

          {/* Desktop Architectural Table (>= md) */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/45">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--line-light)] bg-[var(--abyss)]">
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                    {BUSINESS.ui.occasionsHeaders.occasion}
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                    {BUSINESS.ui.occasionsHeaders.capacity}
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                    {BUSINESS.ui.occasionsHeaders.format}
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                    {BUSINESS.ui.occasionsHeaders.leadTime}
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                    {BUSINESS.ui.occasionsHeaders.priceNote}
                  </th>
                  <th className="p-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)] text-right">
                    <span className="sr-only">{BUSINESS.ui.occasionsReserveRowCta}</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line-light)] text-sm">
                {BUSINESS.occasions.map((row) => (
                  <tr key={row.occasion}>
                    <td className="p-4 font-display text-2xl text-[var(--limestone)]">
                      {row.occasion}
                    </td>
                    <td className="p-4 text-[var(--limestone)] whitespace-nowrap">
                      {row.capacity}
                    </td>
                    <td className="p-4 text-[var(--muted-on-dark)]">{row.format}</td>
                    <td className="p-4 text-[var(--muted-on-dark)] whitespace-nowrap">
                      {row.leadTime}
                    </td>
                    <td className="p-4 font-semibold text-[var(--gold-on-dark)] whitespace-nowrap">
                      {row.priceNote}
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenReserve(
                            row.defaultGuests === '6' ? 'degustacao' : 'carta',
                            row.occasion,
                            row.defaultGuests,
                          )
                        }
                        className="seta text-[var(--wine-on-dark)] hover:text-[var(--gold-on-dark)]"
                      >
                        <span>{BUSINESS.ui.occasionsReserveRowCta}</span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
