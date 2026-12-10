import { HeroAtelier } from '../components/HeroAtelier';
import { MenuLookbook } from '../components/MenuLookbook';
import { BUSINESS } from '../config/business';
import { withBase } from '../hooks/useRouter';
import type { BookingExperience, RoutePath } from '../types/business';
import type { OpenStatus } from '../utils/hours';

interface HomePageProps {
  openStatus: OpenStatus;
  onNavigate: (route: RoutePath) => void;
  onOpenReserve: (
    experience?: BookingExperience,
    prefillNotes?: string,
    initialGuests?: string,
  ) => void;
}

export function HomePage({ openStatus, onNavigate, onOpenReserve }: HomePageProps) {
  return (
    <>
      {/* 1. Full-Bleed Architectural Cinema Hero */}
      <HeroAtelier openStatus={openStatus} onOpenReserve={() => onOpenReserve('carta')} />

      {/* 2. Interlúdio Fotográfico Full-Bleed with luminous gold horizon line */}
      <section
        id="apresentacao"
        aria-label={BUSINESS.ui.interludeCaption}
        className="relative w-full h-[64vh] min-h-[420px] max-h-[760px] overflow-hidden bg-[var(--abyss)]"
      >
        <img
          src={BUSINESS.interlude.image.src}
          alt={BUSINESS.interlude.image.alt}
          loading="lazy"
          className="h-full w-full object-cover opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--abyss)]/90 via-[var(--abyss)]/25 to-[var(--abyss)]/45"
        />
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 h-[1px] bg-[var(--gold-on-dark)]/70"
          style={{ bottom: '15%' }}
        />
        <div className="container-editorial absolute left-0 right-0 bottom-5 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em]">
          <span className="rounded-full border border-[var(--line-light)] bg-[var(--abyss)]/80 backdrop-blur-sm px-4 py-1.5 text-[var(--limestone)]">
            {BUSINESS.ui.interludeCaption}
          </span>
          <span className="rounded-full border border-[var(--line-light)] bg-[var(--abyss)]/80 backdrop-blur-sm px-4 py-1.5 text-[var(--gold-on-dark)]">
            {BUSINESS.ui.interludePlace}
          </span>
        </div>
      </section>

      {/* 3. Faixa Manifesto Costeiro & Fogo Vivo */}
      <section className="manifesto-gradient text-[var(--limestone)] py-20 md:py-28 border-t border-[var(--line-light)]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[var(--line-light)]">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.manifesto.eyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,64px)] text-[var(--limestone)]">
                {BUSINESS.manifesto.title}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-[17px] leading-[1.7] text-[var(--muted-on-wine)]">
                {BUSINESS.manifesto.lead}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.manifesto.pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/25 backdrop-blur-sm p-7"
              >
                <span className="eyebrow text-[var(--gold-on-dark)]">{pillar.index}</span>
                <h3 className="mt-3 font-display text-3xl text-[var(--limestone)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[var(--muted-on-wine)]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Secção Calcário Solar: A Cozinha & Equipa com Arcos Mediterrânicos */}
      <section
        data-surface="light"
        className="surface-light bg-[var(--limestone)] text-[var(--ink)] py-20 md:py-28"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--line-dark)]">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.kitchenTeam.storyEyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(38px,4.6vw,64px)] text-[var(--ink)]">
                {BUSINESS.kitchenTeam.storyTitle}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-5 text-[17px] leading-[1.7] text-[var(--ink)]">
              {BUSINESS.kitchenTeam.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
              <div>
                <p className="eyebrow text-[var(--gold-dark)]">{BUSINESS.ui.teamEyebrow}</p>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl text-[var(--ink)]">
                  {BUSINESS.ui.teamTitle}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {BUSINESS.kitchenTeam.members.map((member) => (
                <article
                  key={member.name}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-6 rounded-2xl border border-[var(--line-dark)] bg-[var(--sand)] p-6"
                >
                  <div className="sm:col-span-5">
                    <div className="arch-frame border border-[var(--line-dark)]">
                      <img src={member.image.src} alt={member.image.alt} loading="lazy" />
                    </div>
                  </div>
                  <div className="sm:col-span-7 flex flex-col justify-center">
                    <p className="eyebrow text-[var(--wine-dark)]">{member.role}</p>
                    <h4 className="mt-2 font-display text-3xl text-[var(--ink)]">{member.name}</h4>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[var(--muted)]">
                      {member.bio}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Secção Atlântica: Lookbook Interativo de Menus (À Carta, Degustação, Garrafeira) */}
      <MenuLookbook onNavigate={onNavigate} onOpenReserve={onOpenReserve} />

      {/* 6. Secção Areia Quente: Avaliações Google */}
      <section
        data-surface="light"
        className="surface-light bg-[var(--sand)] text-[var(--ink)] py-20 md:py-28 border-t border-[var(--line-dark)]"
      >
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--line-dark)]">
            <div>
              <p className="eyebrow text-[var(--wine-dark)]">{BUSINESS.ui.reviewsEyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.5vw,60px)] text-[var(--ink)]">
                {BUSINESS.ui.reviewsTitle}
              </h2>
            </div>

            <div className="rounded-full bg-[var(--abyss)] border border-[var(--line-light)] px-6 py-3 flex items-baseline gap-4 w-fit">
              <span className="font-display text-3xl sm:text-4xl text-[var(--gold-on-dark)]">
                {BUSINESS.reviews.score} ★
              </span>
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--limestone)]">
                {BUSINESS.ui.reviewsRatingSuffix} · {BUSINESS.reviews.totalCount}{' '}
                {BUSINESS.ui.reviewsCountSuffix}
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BUSINESS.reviews.items.map((review) => (
              <blockquote
                key={review.author}
                className="rounded-2xl border border-[var(--line-dark)] bg-[var(--limestone)] p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <p
                    aria-label={BUSINESS.ui.reviewsStarsAriaTemplate.replace(
                      '{rating}',
                      String(review.rating),
                    )}
                    className="eyebrow text-[var(--gold-dark)]"
                  >
                    <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
                  </p>
                  <p className="mt-4 font-display italic text-2xl leading-[1.35] text-[var(--ink)]">
                    “{review.quote}”
                  </p>
                </div>
                <footer className="border-t border-[var(--line-dark)] pt-4">
                  <p className="text-sm font-semibold text-[var(--ink)]">{review.author}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                    {review.context}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Faixa Ponte para Carta e Reservas */}
      <section className="bg-[var(--stage)] text-[var(--limestone)] border-t border-[var(--line-light)] py-20 md:py-24">
        <div className="container-editorial">
          <div className="rounded-2xl border border-[var(--line-light)] bg-[var(--abyss)]/65 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[var(--gold-on-dark)]">{BUSINESS.ui.bridgeEyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(36px,4.8vw,64px)] text-[var(--limestone)]">
                {BUSINESS.ui.bridgeTitle}
              </h2>
              <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.7] text-[var(--muted-on-dark)]">
                {BUSINESS.ui.bridgeBody}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
              <a
                href={withBase('/carta')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/carta');
                }}
                className="btn btn-outline-light w-full sm:w-auto lg:w-[320px]"
              >
                <span>{BUSINESS.ui.bridgeMenuCta}</span>
                <span aria-hidden="true">→</span>
              </a>
              <button
                type="button"
                onClick={() => onOpenReserve('carta')}
                className="btn btn-wine w-full sm:w-auto lg:w-[320px]"
              >
                <span>{BUSINESS.ui.bridgeReserveCta}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
