import { useCallback, useEffect, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { BUSINESS } from './config/business';
import { ConsentProvider } from './context/ConsentContext';
import { useDocumentSeo } from './hooks/useDocumentSeo';
import { useOpenStatus } from './hooks/useOpenStatus';
import { useRouter } from './hooks/useRouter';
import { AmbientePage } from './pages/AmbientePage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservasPage } from './pages/ReservasPage';
import type { BookingExperience, LegalRoute } from './types/business';

function AppShell() {
  const { route, navigate } = useRouter();
  const openStatus = useOpenStatus();
  useDocumentSeo(route);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalExperience, setModalExperience] = useState<BookingExperience>('carta');
  const [modalGuests, setModalGuests] = useState(BUSINESS.ui.modalGuestOptions[0] ?? '2');
  const [modalNotes, setModalNotes] = useState('');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [route]);

  const openReserve = useCallback(
    (
      experience: BookingExperience = 'carta',
      prefillNotes = '',
      initialGuests = BUSINESS.ui.modalGuestOptions[0] ?? '2',
    ) => {
      setModalExperience(experience);
      setModalNotes(prefillNotes);
      setModalGuests(initialGuests);
      setIsMobileNavOpen(false);
      setIsModalOpen(true);
    },
    [],
  );

  const closeReserve = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const isLegalRoute = (r: string): r is LegalRoute =>
    r === '/termos' || r === '/privacidade' || r === '/cookies' || r === '/litigios';

  return (
    <div className="min-h-screen flex flex-col bg-[var(--abyss)] text-[var(--limestone)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[var(--wine)] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-[var(--limestone)]"
      >
        {BUSINESS.ui.skipToContent}
      </a>

      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenReserve={() => openReserve('carta')}
        openStatus={openStatus}
        isModalOpen={isModalOpen}
        isMobileNavOpen={isMobileNavOpen}
        setIsMobileNavOpen={setIsMobileNavOpen}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {route === '/' && (
          <HomePage
            openStatus={openStatus}
            onNavigate={navigate}
            onOpenReserve={openReserve}
          />
        )}
        {route === '/carta' && <MenuPage onOpenReserve={openReserve} />}
        {route === '/ambiente' && <AmbientePage onOpenReserve={openReserve} />}
        {route === '/reservas' && (
          <ReservasPage openStatus={openStatus} onOpenReserve={openReserve} />
        )}
        {isLegalRoute(route) && <LegalPage route={route} onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      <ReservationModal
        isOpen={isModalOpen}
        initialExperience={modalExperience}
        initialGuests={modalGuests}
        initialNotes={modalNotes}
        onClose={closeReserve}
      />

      <CookieBanner onNavigate={navigate} />

      <MobileActionBar
        isModalOpen={isModalOpen}
        isMobileNavOpen={isMobileNavOpen}
        onOpenReserve={() => openReserve('carta')}
      />
    </div>
  );
}

export function App() {
  return (
    <ConsentProvider>
      <AppShell />
    </ConsentProvider>
  );
}

export default App;
