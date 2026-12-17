import { useEffect, useMemo, useState } from 'react';
import { DashboardScreen } from './components/DashboardScreen';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ProModal } from './components/ProModal';
import { ProfessionModal } from './components/ProfessionModal';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ANNUAL_FISCAL_YEAR, MONTHLY_FREE_QUOTA, STORAGE_KEYS, ServiceEntry } from './types';
import { isSameCalendarMonth } from './utils/format';
import { calculateAnnualRecordedRevenue, getNanoEntrepreneurAnnualLimit } from './utils/fiscal';

function readStorageJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readStorageString(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [onboarded, setOnboarded] = useState<boolean>(() => {
    if (import.meta.env.DEV) return false;
    return readStorageString(STORAGE_KEYS.ONBOARDED, 'false') === 'true';
  });

  const [entries, setEntries] = useState<ServiceEntry[]>(() => {
    const loaded = readStorageJSON<ServiceEntry[]>(STORAGE_KEYS.ENTRIES, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  const [profession, setProfession] = useState<string>(() => {
    if (import.meta.env.DEV) return '';
    const saved = readStorageString(STORAGE_KEYS.PROFESSION, '');
    // 'Artesão' era o valor padrão antigo, não uma escolha confirmada do usuário.
    return saved === 'Artesão' ? '' : saved;
  });

  const [waitlistJoined, setWaitlistJoined] = useState<boolean>(
    () => readStorageString(STORAGE_KEYS.PRO_WAITLIST, 'false') === 'true'
  );

  const [isProfessionModalOpen, setIsProfessionModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [proModalState, setProModalState] = useState<{
    open: boolean;
    reason: 'quota' | 'upgrade';
  }>({ open: false, reason: 'upgrade' });
  const [entryToDelete, setEntryToDelete] = useState<ServiceEntry | null>(null);

  useEffect(() => {
    if (onboarded && !profession) setIsProfessionModalOpen(true);
  }, [onboarded, profession]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
    } catch {
      // Ignora erro caso armazenamento esteja indisponível
    }
  }, [entries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFESSION, profession);
    } catch {
      // Ignora erro caso armazenamento esteja indisponível
    }
  }, [profession]);

  const sortedEntries = useMemo(
    () =>
      [...entries].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [entries]
  );

  // O termômetro acompanha somente os lançamentos do exercício fiscal exibido no app.
  const totalAnnual = useMemo(
    () => calculateAnnualRecordedRevenue(entries, ANNUAL_FISCAL_YEAR),
    [entries]
  );

  const annualLimit = useMemo(
    () => getNanoEntrepreneurAnnualLimit(ANNUAL_FISCAL_YEAR),
    []
  );

  const monthlyUsedCount = useMemo(() => {
    const now = new Date();
    return entries.filter((item) => isSameCalendarMonth(item.createdAt, now)).length;
  }, [entries]);

  function handleStartOnboarding() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
    } catch {
      // Ignora erro caso armazenamento esteja indisponível
    }
    setOnboarded(true);
  }

  function handleRegisterEntry(amount: number, description: string): boolean {
    if (monthlyUsedCount >= MONTHLY_FREE_QUOTA) {
      setProModalState({ open: true, reason: 'quota' });
      return false;
    }

    const id =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

    const newEntry: ServiceEntry = {
      id,
      amount,
      profession,
      description,
      createdAt: new Date().toISOString(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    return true;
  }

  function handleConfirmDelete() {
    if (!entryToDelete) return;
    setEntries((prev) => prev.filter((item) => item.id !== entryToDelete.id));
    setEntryToDelete(null);
  }

  function handleJoinWaitlist() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.PRO_WAITLIST, 'true');
    } catch {
      // Ignora erro caso armazenamento esteja indisponível
    }
    setWaitlistJoined(true);
  }

  return (
    <div className="min-h-[100dvh] w-full bg-[#ECEFF3] flex items-center justify-center sm:p-4">
      {/* Moldura mobile-first em proporção 9:16 */}
      <div className="relative w-full h-[100dvh] sm:w-[410px] sm:h-[min(92dvh,730px)] bg-[#F8F9FA] sm:rounded-[28px] sm:border sm:border-[#E5E7EB] sm:shadow-[0_24px_60px_-15px_rgba(17,24,39,0.14)] flex flex-col overflow-hidden">
        {!onboarded ? (
          <WelcomeScreen
            selectedProfession={profession}
            onSelectProfession={(nextProfession) => setProfession(nextProfession)}
            onStart={handleStartOnboarding}
          />
        ) : (
          <DashboardScreen
            totalAnnual={totalAnnual}
            fiscalYear={ANNUAL_FISCAL_YEAR}
            annualLimit={annualLimit}
            isQuotaReached={monthlyUsedCount >= MONTHLY_FREE_QUOTA}
            onOpenQuotaModal={() => setProModalState({ open: true, reason: 'quota' })}
            onOpenHistory={() => setIsHistoryOpen(true)}
            onRegisterEntry={handleRegisterEntry}
          />
        )}

        <ProfessionModal
          isOpen={isProfessionModalOpen}
          selectedProfession={profession}
          onSelect={(nextProfession) => setProfession(nextProfession)}
          onClose={() => setIsProfessionModalOpen(false)}
        />

        <HistoryDrawer
          isOpen={isHistoryOpen}
          entries={sortedEntries}
          monthlyUsedCount={monthlyUsedCount}
          profession={profession}
          onOpenProfessions={() => setIsProfessionModalOpen(true)}
          onClose={() => setIsHistoryOpen(false)}
          onOpenPro={() => setProModalState({ open: true, reason: 'upgrade' })}
          onRequestDelete={(entry) => setEntryToDelete(entry)}
        />

        <ProModal
          isOpen={proModalState.open}
          reason={proModalState.reason}
          fiscalYear={ANNUAL_FISCAL_YEAR}
          waitlistJoined={waitlistJoined}
          onJoinWaitlist={handleJoinWaitlist}
          onClose={() => setProModalState((prev) => ({ ...prev, open: false }))}
        />

        <DeleteConfirmModal
          entry={entryToDelete}
          onCancel={() => setEntryToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
}
