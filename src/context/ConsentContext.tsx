import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

export interface ConsentState {
  decided: boolean;
  maps: boolean;
}

interface ConsentContextValue {
  consent: ConsentState;
  showBanner: boolean;
  showPreferences: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (maps: boolean) => void;
  enableMaps: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const STORAGE_KEY = 'mb_consent_v1';

const DEFAULT_CONSENT: ConsentState = {
  decided: false,
  maps: false,
};

function readStoredConsent(): ConsentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONSENT;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    return {
      decided: Boolean(parsed.decided),
      maps: Boolean(parsed.maps),
    };
  } catch {
    return DEFAULT_CONSENT;
  }
}

function writeStoredConsent(state: ConsentState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(() =>
    typeof window !== 'undefined' ? readStoredConsent() : DEFAULT_CONSENT,
  );
  const [showPreferences, setShowPreferences] = useState(false);

  const persist = useCallback((next: ConsentState) => {
    setConsent(next);
    writeStoredConsent(next);
  }, []);

  const acceptAll = useCallback(() => {
    persist({ decided: true, maps: true });
    setShowPreferences(false);
  }, [persist]);

  const rejectOptional = useCallback(() => {
    persist({ decided: true, maps: false });
    setShowPreferences(false);
  }, [persist]);

  const savePreferences = useCallback(
    (maps: boolean) => {
      persist({ decided: true, maps });
      setShowPreferences(false);
    },
    [persist],
  );

  const enableMaps = useCallback(() => {
    persist({ decided: true, maps: true });
  }, [persist]);

  const openPreferences = useCallback(() => setShowPreferences(true), []);
  const closePreferences = useCallback(() => setShowPreferences(false), []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        showBanner: !consent.decided && !showPreferences,
        showPreferences,
        acceptAll,
        rejectOptional,
        savePreferences,
        enableMaps,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) {
    throw new Error('useConsent must be used within ConsentProvider');
  }
  return ctx;
}
