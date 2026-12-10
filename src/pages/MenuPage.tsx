import { useState } from 'react';
import { BUSINESS } from '../config/business';
import type { BookingExperience, MenuFilterKey, MenuTag } from '../types/business';
import { buildVoucherMessage, buildWhatsAppUrl } from '../utils/booking';

interface MenuPageProps {
  onOpenReserve: (
    experience?: BookingExperience,
    prefillNotes?: string,
    initialGuests?: string,
  ) => void;
}

export function MenuPage({ onOpenReserve }: MenuPageProps) {
  const [activeFilter, setActiveFilter] = useState<MenuFilterKey>('Todos');
  const [activeTag, setActiveTag] = useState<MenuTag | 'all'>('all');
  const [previewDishId, setPreviewDishId] = useState<string>(BUSINESS.menuItems[0]?.id ?? '');
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(null);

  const showTasting = activeFilter === 'Todos' || activeFilter === 'Degustação';
  const visibleCategories = BUSINESS.ui.cartaCategories.filter(
    (cat) => activeFilter === 'Todos' || activeFilter === cat,
  );
  const showGarrafeira = activeFilter === 'Todos' || activeFilter === 'Garrafeira';
  const showVouchers = activeFilter === 'Todos' || activeFilter === 'Vales-Oferta';

  const filteredMenuItems = BUSINESS.menuItems.filter((item) => {
    const matchesCategory = visibleCategories.includes(item.category);
    const matchesTag = activeTag === 'all' || item.tags.includes(activeTag);
    return matchesCategory && matchesTag;
  });

  const activePreviewDish =
    filteredMenuItems.find((item) => item.id === previewDishId) ??
    filteredMenuItems[0] ??
    BUSINESS.menuItems[0]!;

  return (
    <>
      {/* Dark Atlantic Editorial Header */}
      <section className="bg-[var(--abyss)] text-[var(--limestone)] pt-32 pb-14 border-b border-[var(--line-light)]">
        <div className="container-editorial">
          <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.cartaEyebrow}</p>
          <h1 className="mt-3 font-display text-[clamp(44px,6vw,84px)] text-[var(--limestone)]">
            {BUSINESS.ui.cartaTitle}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-[var(--muted-on-dark)]">
            {BUSINESS.ui.cartaSubtitle}
          </p>

          {/* Pill Filter Bar */}
          <div
            role="group"
            aria-label={BUSINESS.ui.cartaEyebrow}
            className="mt-10 flex flex-wrap gap-2.5"
          >
            {BUSINESS.ui.cartaFilters.map((filter) => {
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
        </div>
      </section>

      {/* Destaque Menu de Degustação (Split Foto + Painel Coastal-Fire) */}
      {showTasting && (
        <section className="bg-[var(--abyss)] py-12 border-b border-[var(--line-light)]">
          <div className="container-editorial">
            <div className="manifesto-gradient rounded-2xl overflow-hidden border border-[var(--line-light)] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 min-h-[340px] lg:min-h-full relative overflow-hidden bg-[var(--abyss)]">
                <img
                  src={BUSINESS.tastingMenu.image.src}
                  alt={BUSINESS.tastingMenu.image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between text-[var(--limestone)]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow text-[var(--gold-on-dark)]">
                      {BUSINESS.tastingMenu.eyebrow}
                    </span>
                    <span className="rounded-full border border-[var(--gold-on-dark)]/60 bg-[var(--abyss)]/35 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--gold-on-dark)]">
                      {BUSINESS.tastingMenu.badge}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-[clamp(34px,4.2vw,56px)] text-[var(--limestone)]">
                    {BUSINESS.tastingMenu.title}
                  </h2>
                  <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.7] text-[var(--muted-on-wine)]">
                    {BUSINESS.tastingMenu.subtitle}
                  </p>

                  <ol className="mt-8 divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
                    {BUSINESS.tastingMenu.moments.map((m) => (
                      <li
                        key={m.index}
                        className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
                      >
                        <span className="sm:col-span-4 text-xs uppercase tracking-[0.16em] text-[var(--gold-on-dark)] font-semibold">
                          {m.index} · {m.name}
                        </span>
                        <span className="sm:col-span-8 text-sm text-[var(--muted-on-wine)]">
                          {m.note}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div>
                    <p className="font-display text-3xl tabular-nums text-[var(--gold-on-dark)]">
                      {BUSINESS.tastingMenu.pricePerPerson}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--muted-on-wine)]">
                      {BUSINESS.tastingMenu.pairingLabel} · {BUSINESS.tastingMenu.pairingPrice}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenReserve('degustacao', BUSINESS.tastingMenu.title)}
                    className="btn btn-gold"
                  >
                    <span>{BUSINESS.tastingMenu.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Carta em Calcário Solar com Dietary Pill Filter & Sticky Lookbook Preview */}
      {visibleCategories.length > 0 && (
        <section
          data-surface="light"
          className="surface-light bg-[var(--limestone)] text-[var(--ink)] py-20 md:py-24"
        >
          <div className="container-editorial">
            <div className="border-b border-[var(--line-dark)] pb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                {BUSINESS.ui.cartaVatNote}
              </p>

              {/* Pill Dietary / Selection Tag Bar */}
              <div
                role="group"
                aria-label={BUSINESS.ui.cartaTagAllLabel}
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  aria-pressed={activeTag === 'all'}
                  onClick={() => setActiveTag('all')}
                  className={`rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                    activeTag === 'all'
                      ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--limestone)]'
                      : 'border-[var(--line-dark)] text-[var(--ink)] hover:bg-[var(--sand)]'
                  }`}
                >
                  {BUSINESS.ui.cartaTagAllLabel}
                </button>
                {BUSINESS.ui.cartaTags.map((tag) => {
                  const selected = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveTag(tag)}
                      className={`rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                        selected
                          ? 'border-[var(--wine)] bg-[var(--wine)] text-[var(--limestone)]'
                          : 'border-[var(--line-dark)] text-[var(--ink)] hover:border-[var(--wine-dark)] hover:bg-[var(--sand)]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left 8 cols: Interactive Menu Groups */}
              <div className="lg:col-span-8 space-y-16">
                {visibleCategories.map((category) => {
                  const items = filteredMenuItems.filter((item) => item.category === category);
                  return (
                    <div key={category}>
                      <h2 className="font-display text-[clamp(34px,4vw,52px)] text-[var(--ink)] pb-5 border-b border-[var(--line-dark)]">
                        {category}
                      </h2>

                      {items.length === 0 ? (
                        <p className="py-8 text-sm text-[var(--muted)]">
                          {BUSINESS.ui.cartaEmptyTagFilter}
                        </p>
                      ) : (
                        <div className="divide-y divide-[var(--line-dark)]">
                          {items.map((item) => {
                            const isPreviewed = activePreviewDish.id === item.id;
                            const isMobileOpen = mobileOpenId === item.id;
                            return (
                              <article
                                key={item.id}
                                onMouseEnter={() => setPreviewDishId(item.id)}
                                onFocusCapture={() => setPreviewDishId(item.id)}
                                className={`py-6 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl lg:border-l-2 transition-colors ${
                                  isPreviewed
                                    ? 'lg:bg-[var(--sand)] lg:border-[var(--wine-dark)]'
                                    : 'lg:border-transparent'
                                }`}
                              >
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                                  <div className="md:col-span-8">
                                    <div className="flex flex-wrap items-center gap-2.5">
                                      <h3 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                                        {item.name}
                                      </h3>
                                      {item.tags.map((tag) => (
                                        <span
                                          key={tag}
                                          className="rounded-full border border-[var(--line-dark)] bg-[var(--limestone)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--wine-dark)]"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                    <p className="mt-2 text-[15px] leading-[1.65] text-[var(--muted)]">
                                      {item.description}
                                    </p>
                                    <p className="mt-2 text-xs text-[var(--muted)]">
                                      <strong className="font-semibold text-[var(--ink)]">
                                        {BUSINESS.ui.cartaAllergensPrefix}
                                      </strong>{' '}
                                      {item.allergens}
                                    </p>
                                  </div>

                                  <div className="md:col-span-4 flex flex-wrap items-center md:justify-end gap-x-5 gap-y-2">
                                    <span className="font-display text-2xl tabular-nums text-[var(--gold-dark)] font-medium">
                                      {item.price}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onOpenReserve('carta', item.name)}
                                      className="seta text-[var(--wine-dark)] hover:text-[var(--ink)]"
                                    >
                                      <span>{BUSINESS.ui.cartaQuickReserve}</span>
                                      <span aria-hidden="true">→</span>
                                    </button>
                                  </div>
                                </div>

                                {/* Mobile inline photo & pairing expander */}
                                <div className="mt-3 lg:hidden">
                                  <button
                                    type="button"
                                    aria-expanded={isMobileOpen}
                                    onClick={() =>
                                      setMobileOpenId(isMobileOpen ? null : item.id)
                                    }
                                    className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--wine-dark)] cursor-pointer"
                                  >
                                    {isMobileOpen
                                      ? `${BUSINESS.ui.lookbookMobileCollapse} −`
                                      : `${BUSINESS.ui.lookbookMobileExpand} +`}
                                  </button>

                                  {isMobileOpen && (
                                    <div className="mt-4 rounded-xl border border-[var(--line-dark)] bg-[var(--sand)] p-4 space-y-3">
                                      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-[var(--line-dark)]">
                                        <img
                                          src={item.image.src}
                                          alt={item.image.alt}
                                          loading="lazy"
                                          className="h-full w-full object-cover"
                                        />
                                      </div>
                                      <p className="text-sm text-[var(--ink)]">
                                        <strong className="font-semibold">
                                          {BUSINESS.ui.cartaPairingLabel}
                                        </strong>{' '}
                                        {item.pairing}
                                      </p>
                                      <p className="text-xs text-[var(--muted)]">{item.origin}</p>
                                    </div>
                                  )}
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right 4 cols: Desktop Sticky Dish Photography & Pairing Frame */}
              {filteredMenuItems.length > 0 && (
                <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 rounded-2xl overflow-hidden border border-[var(--line-light)] bg-[var(--abyss)] text-[var(--limestone)]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--abyss)]">
                    {filteredMenuItems.map((dish) => {
                      const isActive = dish.id === activePreviewDish.id;
                      return (
                        <img
                          key={dish.id}
                          src={dish.image.src}
                          alt={dish.image.alt}
                          aria-hidden={!isActive}
                          className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                            isActive
                              ? 'opacity-100 scale-100 z-[1]'
                              : 'opacity-0 scale-[1.04] z-0'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <div className="p-6 border-t border-[var(--line-light)] space-y-4">
                    <p className="eyebrow text-[var(--gold-on-dark)]">
                      {activePreviewDish.category}
                    </p>
                    <h3 className="font-display text-2xl text-[var(--limestone)]">
                      {activePreviewDish.name}
                    </h3>
                    <div className="border-t border-[var(--line-light)] pt-3 space-y-2 text-xs">
                      <div>
                        <p className="eyebrow text-[var(--wine-on-dark)]">
                          {BUSINESS.ui.lookbookPairingToggle}
                        </p>
                        <p className="mt-1 text-sm text-[var(--limestone)]">
                          {activePreviewDish.pairing}
                        </p>
                      </div>
                      <div>
                        <p className="eyebrow text-[var(--gold-on-dark)]">
                          {BUSINESS.ui.lookbookOriginToggle}
                        </p>
                        <p className="mt-1 text-sm text-[var(--muted-on-dark)]">
                          {activePreviewDish.origin}
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Prateleira Atlântica: Garrafeira do Oeste */}
      {showGarrafeira && (
        <section className="bg-[var(--slate)] text-[var(--limestone)] py-20 md:py-24 border-t border-[var(--line-light)]">
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--line-light)] items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow text-[var(--gold-on-dark)]">
                  {BUSINESS.ui.garrafeiraEyebrow}
                </p>
                <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--limestone)]">
                  {BUSINESS.ui.garrafeiraTitle}
                </h2>
                <p className="mt-3 max-w-[54ch] text-[16px] leading-[1.7] text-[var(--muted-on-dark)]">
                  {BUSINESS.ui.garrafeiraSubtitle}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]">
                  <img
                    src={BUSINESS.garrafeira.image.src}
                    alt={BUSINESS.garrafeira.image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-[var(--line-light)]">
              {BUSINESS.garrafeira.wines.map((wine) => (
                <article
                  key={wine.id}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center"
                >
                  <div className="md:col-span-7">
                    <p className="eyebrow text-[var(--wine-on-dark)]">
                      {wine.region} · {wine.grape}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-[var(--limestone)]">
                      {wine.name}
                    </h3>
                    <p className="mt-2 text-[15px] text-[var(--muted-on-dark)]">
                      {wine.tastingNotes}
                    </p>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[var(--muted-on-dark)]">
                      {wine.serviceTemp}
                    </p>
                  </div>
                  <div className="md:col-span-5 flex md:justify-end gap-8">
                    <div>
                      <p className="eyebrow text-[var(--muted-on-dark)]">
                        {BUSINESS.ui.garrafeiraGlassLabel}
                      </p>
                      <p className="mt-1 font-display text-2xl tabular-nums text-[var(--gold-on-dark)]">
                        {wine.glassPrice}
                      </p>
                    </div>
                    <div className="border-l border-[var(--line-light)] pl-8">
                      <p className="eyebrow text-[var(--muted-on-dark)]">
                        {BUSINESS.ui.garrafeiraBottleLabel}
                      </p>
                      <p className="mt-1 font-display text-2xl tabular-nums text-[var(--gold-on-dark)]">
                        {wine.bottlePrice}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vales-Oferta em Areia Quente */}
      {showVouchers && (
        <section
          data-surface="light"
          className="surface-light bg-[var(--sand)] text-[var(--ink)] py-20 md:py-24 border-t border-[var(--line-dark)]"
        >
          <div className="container-editorial">
            <div className="pb-12 border-b border-[var(--line-dark)]">
              <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.ui.vouchersEyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--ink)]">
                {BUSINESS.ui.vouchersTitle}
              </h2>
              <p className="mt-3 max-w-[56ch] text-[16px] text-[var(--muted)]">
                {BUSINESS.ui.vouchersSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {BUSINESS.vouchers.map((tier) => {
                const voucherHref = buildWhatsAppUrl(
                  BUSINESS.contact.whatsappDigits,
                  buildVoucherMessage(tier, BUSINESS.bookingTemplates.voucherTemplate),
                );
                return (
                  <article
                    key={tier.id}
                    className="rounded-2xl border border-[var(--line-dark)] bg-[var(--limestone)] p-7 flex flex-col justify-between gap-8"
                  >
                    <div>
                      <p className="eyebrow text-[var(--wine-dark)]">{tier.subtitle}</p>
                      <h3 className="mt-2 font-display text-3xl text-[var(--ink)]">{tier.title}</h3>
                      <p className="mt-4 text-[15px] leading-[1.65] text-[var(--muted)]">
                        {tier.includes}
                      </p>
                    </div>

                    <div className="space-y-5">
                      <p className="font-display text-4xl tabular-nums text-[var(--gold-dark)]">
                        {tier.price}
                      </p>
                      <a
                        href={voucherHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-dark w-full"
                      >
                        <span>{tier.ctaLabel}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
