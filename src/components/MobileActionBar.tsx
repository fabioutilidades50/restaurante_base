import { BUSINESS } from '../config/business';
import { useConsent } from '../context/ConsentContext';
import { buildReservationMessage, buildWhatsAppUrl } from '../utils/booking';

interface MobileActionBarProps {
  isModalOpen: boolean;
  isMobileNavOpen: boolean;
  onOpenReserve: () => void;
}

export function MobileActionBar({
  isModalOpen,
  isMobileNavOpen,
  onOpenReserve,
}: MobileActionBarProps) {
  const { showBanner, showPreferences } = useConsent();

  if (showBanner || showPreferences || isModalOpen || isMobileNavOpen) {
    return null;
  }

  const quickWhatsAppUrl = buildWhatsAppUrl(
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
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 grid grid-cols-2 gap-2.5 border-t border-[var(--line-light)] bg-[var(--abyss)]/95 backdrop-blur-md p-2.5">
      <button
        type="button"
        onClick={onOpenReserve}
        className="rounded-full py-3 px-4 text-center text-[11px] font-semibold uppercase tracking-[0.16em] bg-[var(--wine)] text-[var(--limestone)] cursor-pointer"
      >
        {BUSINESS.ui.mobileReserveLabel}
      </button>
      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full py-3 px-4 text-center text-[11px] font-semibold uppercase tracking-[0.16em] border border-[var(--line-light)] text-[var(--gold-on-dark)] no-underline"
      >
        {BUSINESS.ui.mobileWhatsAppLabel}
      </a>
    </div>
  );
}
