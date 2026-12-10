import { useState } from 'react';
import { BUSINESS } from '../config/business';
import { withBase } from '../hooks/useRouter';
import type { BookingExperience, ImageAsset, RoutePath } from '../types/business';

interface MenuLookbookProps {
  onNavigate: (route: RoutePath) => void;
  onOpenReserve: (
    experience?: BookingExperience,
    prefillNotes?: string,
    initialGuests?: string,
  ) => void;
}

type LookbookTab = 'carta' | 'degustacao' | 'garrafeira';
type DetailLayer = 'pairing' | 'origin';

interface LookbookEntry {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: string;
  pairing: string;
  origin: string;
  image: ImageAsset;
  reserveExperience: BookingExperience;
  reserveNotes: string;
}

const FEATURED_CARTA_IDS = [
  'ent-ostra',
  'ent-polvo',
  'fm-salmonete',
  'fm-pregado',
  'fm-arroz',
  'fm-vazia',
];

function buildEntriesForTab(tab: LookbookTab): LookbookEntry[] {
  if (tab === 'degustacao') {
    return BUSINESS.tastingMenu.moments.map((m) => ({
      id: `deg-${m.index}`,
      tag: `${m.index} · ${BUSINESS.tastingMenu.eyebrow}`,
      title: m.name,
      description: m.note,
      price: BUSINESS.tastingMenu.pricePerPerson,
      pairing: m.pairing,
      origin: m.origin,
      image: m.image,
      reserveExperience: 'degustacao',
      reserveNotes: BUSINESS.tastingMenu.title,
    }));
  }

  if (tab === 'garrafeira') {
    return BUSINESS.garrafeira.wines.map((w) => ({
      id: w.id,
      tag: `${w.region} · ${w.grape}`,
      title: w.name,
      description: w.tastingNotes,
      price: `${w.glassPrice} / ${w.bottlePrice}`,
      pairing: `${BUSINESS.ui.garrafeiraGlassLabel} ${w.glassPrice} · ${BUSINESS.ui.garrafeiraBottleLabel} ${w.bottlePrice}`,
      origin: w.serviceTemp,
      image: w.image,
      reserveExperience: 'carta',
      reserveNotes: w.name,
    }));
  }

  const featuredSet = new Set(FEATURED_CARTA_IDS);
  const picked = BUSINESS.menuItems.filter((item) => featuredSet.has(item.id));
  const list = picked.length > 0 ? picked : BUSINESS.menuItems.slice(0, 6);

  return list.map((item) => ({
    id: item.id,
    tag: `${item.category}${item.tags[0] ? ` · ${item.tags[0]}` : ''}`,
    title: item.name,
    description: item.description,
    price: item.price,
    pairing: item.pairing,
    origin: item.origin,
    image: item.image,
    reserveExperience: 'carta',
    reserveNotes: item.name,
  }));
}

export function MenuLookbook({ onNavigate, onOpenReserve }: MenuLookbookProps) {
  const [activeTab, setActiveTab] = useState<LookbookTab>('carta');
  const [detailLayer, setDetailLayer] = useState<DetailLayer>('pairing');

  const entries = buildEntriesForTab(activeTab);
  const [selectedId, setSelectedId] = useState<string>(entries[0]?.id ?? '');
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  const activeEntry = entries.find((entry) => entry.id === selectedId) ?? entries[0]!;

  const handleTabChange = (nextTab: LookbookTab) => {
    setActiveTab(nextTab);
    const nextEntries = buildEntriesForTab(nextTab);
    setSelectedId(nextEntries[0]?.id ?? '');
    setMobileExpandedId(null);
  };

  return (
    <section
      id="menus-lookbook"
      className="bg-[var(--slate)] text-[var(--limestone)] py-20 md:py-28 border-t border-[var(--line-light)]"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[var(--line-light)]">
          <div>
            <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.lookbookEyebrow}</p>
            <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--limestone)]">
              {BUSINESS.ui.lookbookTitle}
            </h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-[1.7] text-[var(--muted-on-dark)]">
              {BUSINESS.ui.lookbookSubtitle}
            </p>
          </div>

          <a
            href={withBase('/carta')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/carta');
            }}
            className="seta shrink-0 text-[var(--gold-on-dark)] hover:text-[var(--limestone)]"
          >
            <span>{BUSINESS.ui.featuredAction}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* 3 Pill Mode Tabs */}
        <div
          role="tablist"
          aria-label={BUSINESS.ui.lookbookEyebrow}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {(
            [
              { key: 'carta', label: BUSINESS.ui.lookbookTabs.carta },
              { key: 'degustacao', label: BUSINESS.ui.lookbookTabs.degustacao },
              { key: 'garrafeira', label: BUSINESS.ui.lookbookTabs.garrafeira },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleTabChange(tab.key)}
                className={`rounded-full border px-5 py-2.5 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-[var(--wine)] bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                    : 'border-[var(--line-light)] bg-[var(--abyss)]/50 text-[var(--muted-on-dark)] hover:text-[var(--gold-on-dark)] hover:border-[var(--gold-on-dark)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Split-Screen Editorial Lookbook */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Typography-First Interactive Ledger */}
          <div className="lg:col-span-7 divide-y divide-[var(--line-light)] border-y border-[var(--line-light)]">
            {entries.map((entry) => {
              const isSelected = entry.id === activeEntry.id;
              const isMobileOpen = mobileExpandedId === entry.id;

              return (
                <div key={entry.id} className="py-5 sm:py-6">
                  {/* Desktop Hover/Focus/Click Trigger */}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onMouseEnter={() => setSelectedId(entry.id)}
                    onFocus={() => setSelectedId(entry.id)}
                    onClick={() => {
                      setSelectedId(entry.id);
                      if (window.innerWidth < 1024) {
                        setMobileExpandedId(isMobileOpen ? null : entry.id);
                      }
                    }}
                    className={`w-full text-left cursor-pointer lg:border-l-2 lg:pl-5 transition-opacity duration-300 ${
                      isSelected
                        ? 'lg:border-[var(--wine-on-dark)] opacity-100'
                        : 'lg:border-transparent lg:opacity-65 lg:hover:opacity-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span className="eyebrow text-[var(--wine-on-dark)]">{entry.tag}</span>
                      <span className="font-display text-2xl tabular-nums text-[var(--gold-on-dark)]">
                        {entry.price}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 font-display text-2xl sm:text-3xl text-[var(--limestone)] transition-all ${
                        isSelected ? 'lg:italic lg:text-[var(--limestone)]' : ''
                      }`}
                    >
                      {entry.title}
                    </h3>

                    <p className="mt-2 text-[15px] leading-[1.65] text-[var(--muted-on-dark)] max-w-[58ch]">
                      {entry.description}
                    </p>

                    <span className="mt-3 inline-flex lg:hidden items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[var(--wine-on-dark)]">
                      <span>
                        {isMobileOpen
                          ? BUSINESS.ui.lookbookMobileCollapse
                          : BUSINESS.ui.lookbookMobileExpand}
                      </span>
                      <span aria-hidden="true">{isMobileOpen ? '−' : '+'}</span>
                    </span>
                  </button>

                  {/* Mobile Inline Accordion Preview (< 1024px) */}
                  {isMobileOpen && (
                    <div className="mt-4 rounded-xl border border-[var(--line-light)] bg-[var(--abyss)]/75 p-4 lg:hidden space-y-4">
                      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-[var(--line-light)] bg-[var(--abyss)]">
                        <img
                          src={entry.image.src}
                          alt={entry.image.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs border-b border-[var(--line-light)] pb-4">
                        <div>
                          <p className="eyebrow text-[var(--gold-on-dark)]">
                            {BUSINESS.ui.lookbookPairingToggle}
                          </p>
                          <p className="mt-1 text-sm text-[var(--limestone)]">{entry.pairing}</p>
                        </div>
                        <div>
                          <p className="eyebrow text-[var(--gold-on-dark)]">
                            {BUSINESS.ui.lookbookOriginToggle}
                          </p>
                          <p className="mt-1 text-sm text-[var(--limestone)]">{entry.origin}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onOpenReserve(entry.reserveExperience, entry.reserveNotes)
                        }
                        className="btn btn-wine w-full"
                      >
                        <span>
                          {activeTab === 'degustacao'
                            ? BUSINESS.tastingMenu.ctaLabel
                            : activeTab === 'garrafeira'
                              ? BUSINESS.ui.lookbookReserveWineCta
                              : BUSINESS.ui.cartaQuickReserve}
                        </span>
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Framed Preview Viewport + Pairing/Origin Layer (Desktop >= 1024px) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden border border-[var(--line-light)] bg-[var(--abyss)]">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--abyss)]">
                {entries.map((entry) => {
                  const isActive = entry.id === activeEntry.id;
                  return (
                    <img
                      key={entry.id}
                      src={entry.image.src}
                      alt={entry.image.alt}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                        isActive ? 'opacity-100 scale-100 z-[1]' : 'opacity-0 scale-[1.04] z-0'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="border-t border-[var(--line-light)] p-6 space-y-5">
                {/* Interactive Pairing vs Origin Pill Toggle */}
                <div className="flex rounded-full border border-[var(--line-light)] p-1 bg-[var(--slate)]">
                  <button
                    type="button"
                    aria-pressed={detailLayer === 'pairing'}
                    onClick={() => setDetailLayer('pairing')}
                    className={`flex-1 rounded-full py-2 px-3 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                      detailLayer === 'pairing'
                        ? 'bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                        : 'text-[var(--muted-on-dark)] hover:text-[var(--limestone)]'
                    }`}
                  >
                    {BUSINESS.ui.lookbookPairingToggle}
                  </button>
                  <button
                    type="button"
                    aria-pressed={detailLayer === 'origin'}
                    onClick={() => setDetailLayer('origin')}
                    className={`flex-1 rounded-full py-2 px-3 text-[11px] uppercase tracking-[0.16em] cursor-pointer transition-colors ${
                      detailLayer === 'origin'
                        ? 'bg-[var(--wine)] text-[var(--limestone)] font-semibold'
                        : 'text-[var(--muted-on-dark)] hover:text-[var(--limestone)]'
                    }`}
                  >
                    {BUSINESS.ui.lookbookOriginToggle}
                  </button>
                </div>

                <div className="min-h-[82px]">
                  <p className="eyebrow text-[var(--gold-on-dark)]">
                    {detailLayer === 'pairing'
                      ? BUSINESS.ui.lookbookPairingToggle
                      : BUSINESS.ui.lookbookOriginToggle}
                  </p>
                  <p className="mt-2 font-display text-2xl leading-snug text-[var(--limestone)]">
                    {detailLayer === 'pairing' ? activeEntry.pairing : activeEntry.origin}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenReserve(activeEntry.reserveExperience, activeEntry.reserveNotes)
                  }
                  className="btn btn-wine w-full"
                >
                  <span>
                    {activeTab === 'degustacao'
                      ? BUSINESS.tastingMenu.ctaLabel
                      : activeTab === 'garrafeira'
                        ? BUSINESS.ui.lookbookReserveWineCta
                        : BUSINESS.ui.cartaQuickReserve}
                  </span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
