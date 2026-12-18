import { useEffect, useMemo, useState } from 'react';
import { DashboardScreen } from './components/DashboardScreen';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { EntryEditModal } from './components/EntryEditModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ProfessionModal } from './components/ProfessionModal';
import { ANNUAL_FISCAL_YEAR, STORAGE_KEYS, ServiceEntry } from './types';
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
  // No preview DEV, a tela inicial reaparece a cada recarga para facilitar a validação.
  const [onboarded, setOnboarded] = useState<boolean>(
    () => import.meta.env.DEV ? false : readStorageString(STORAGE_KEYS.ONBOARDED, 'false') === 'true'
  );
  const [profession, setProfession] = useState(() => readStorageString(STORAGE_KEYS.PROFESSION, ''));
  const [isProfessionModalOpen, setIsProfessionModalOpen] = useState(false);
  const [entries, setEntries] = useState<ServiceEntry[]>(() => {
    const loaded = readStorageJSON<ServiceEntry[]>(STORAGE_KEYS.ENTRIES, []);
    return Array.isArray(loaded) ? loaded : [];
  });
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<ServiceEntry | null>(null);
  const [entryToEdit, setEntryToEdit] = useState<ServiceEntry | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
    } catch {
      // Mantém o app funcionando caso o armazenamento esteja indisponível.
    }
  }, [entries]);

  const sortedEntries = useMemo(
    () => [...entries].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [entries]
  );
  const totalAnnual = useMemo(
    () => calculateAnnualRecordedRevenue(entries, ANNUAL_FISCAL_YEAR),
    [entries]
  );
  const annualLimit = useMemo(
    () => getNanoEntrepreneurAnnualLimit(ANNUAL_FISCAL_YEAR),
    []
  );

  function handleStartOnboarding(selectedProfession: string) {
    const cleanProfession = selectedProfession.trim();
    if (!cleanProfession) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
      window.localStorage.setItem(STORAGE_KEYS.PROFESSION, cleanProfession);
    } catch {
      // Mantém o app funcionando caso o armazenamento esteja indisponível.
    }
    setProfession(cleanProfession);
    setOnboarded(true);
  }

  function handleChangeProfession(nextProfession: string) {
    const cleanProfession = nextProfession.trim();
    if (!cleanProfession) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.PROFESSION, cleanProfession);
    } catch {
      // Mantém o app funcionando caso o armazenamento esteja indisponível.
    }
    setProfession(cleanProfession);
    setIsProfessionModalOpen(false);
  }

  function handleRegisterEntry(amount: number, description: string): boolean {
    const id = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const newEntry: ServiceEntry = {
      id, amount, profession: '', description, createdAt: new Date().toISOString(),
    };
    setEntries((previous) => [newEntry, ...previous]);
    return true;
  }

  function handleSaveEditedEntry(amount: number, description: string) {
    if (!entryToEdit) return;
    setEntries((previous) => previous.map((item) =>
      item.id === entryToEdit.id ? { ...item, amount, description } : item
    ));
    setEntryToEdit(null);
  }

  function handleConfirmDelete() {
    if (!entryToDelete) return;
    setEntries((previous) => previous.filter((item) => item.id !== entryToDelete.id));
    setEntryToDelete(null);
  }

  return (
    <div className="min-h-[100dvh] w-full bg-[#ECEFF3] flex items-center justify-center sm:p-4">
      <div className="relative w-full h-[100dvh] sm:w-[410px] sm:h-[min(92dvh,730px)] bg-[#F8F9FA] sm:rounded-[28px] sm:border sm:border-[#E5E7EB] sm:shadow-[0_24px_60px_-15px_rgba(17,24,39,0.14)] flex flex-col overflow-hidden">
        {!onboarded || !profession ? (
          <WelcomeScreen onStart={handleStartOnboarding} />
        ) : (
          <DashboardScreen
            totalAnnual={totalAnnual}
            fiscalYear={ANNUAL_FISCAL_YEAR}
            annualLimit={annualLimit}
            profession={profession}
            onChangeProfession={() => setIsProfessionModalOpen(true)}
            onOpenHistory={() => setIsHistoryOpen(true)}
            onRegisterEntry={handleRegisterEntry}
          />
        )}
        <HistoryDrawer
          isOpen={isHistoryOpen}
          entries={sortedEntries}
          onClose={() => setIsHistoryOpen(false)}
          onRequestDelete={setEntryToDelete}
          onRequestEdit={setEntryToEdit}
        />
        <EntryEditModal entry={entryToEdit} onCancel={() => setEntryToEdit(null)} onSave={handleSaveEditedEntry} />
        <DeleteConfirmModal entry={entryToDelete} onCancel={() => setEntryToDelete(null)} onConfirm={handleConfirmDelete} />
        <ProfessionModal
          isOpen={isProfessionModalOpen}
          selectedProfession={profession}
          onSelect={handleChangeProfession}
          onClose={() => setIsProfessionModalOpen(false)}
        />
      </div>
    </div>
  );
}
