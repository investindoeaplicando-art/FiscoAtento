import { useEffect, useMemo, useState } from 'react';
import { DashboardScreen } from './components/DashboardScreen';
import { EligibilityAssessmentModal } from './components/EligibilityAssessmentModal';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { EntryEditModal } from './components/EntryEditModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { ProfessionModal } from './components/ProfessionModal';
import { WelcomeScreen } from './components/WelcomeScreen';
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
  // No preview de desenvolvimento, a tela inicial reaparece a cada recarga
  // para facilitar a validação do onboarding. Em produção, respeita a escolha salva.
  const [onboarded, setOnboarded] = useState<boolean>(
    () => import.meta.env.DEV ? false : readStorageString(STORAGE_KEYS.ONBOARDED, 'false') === 'true'
  );

  const [entries, setEntries] = useState<ServiceEntry[]>(() => {
    const loaded = readStorageJSON<ServiceEntry[]>(STORAGE_KEYS.ENTRIES, []);
    return Array.isArray(loaded) ? loaded : [];
  });

  const [profession, setProfession] = useState<string>(() => {
    const saved = readStorageString(STORAGE_KEYS.PROFESSION, '');
    // 'Artesão' era o valor padrão antigo, não uma escolha confirmada do usuário.
    return saved === 'Artesão' ? '' : saved;
  });

  const [isProfessionModalOpen, setIsProfessionModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [entryToDelete, setEntryToDelete] = useState<ServiceEntry | null>(null);
  const [entryToEdit, setEntryToEdit] = useState<ServiceEntry | null>(null);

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

  // Separa a receita da atividade selecionada das demais atividades já registradas.
  // Isso permite aplicar a regra especial de 25% somente à receita de transporte/entrega,
  // sem reduzir indevidamente a receita de outros trabalhos.
  const selectedActivityAnnualRevenue = useMemo(
    () => calculateAnnualRecordedRevenue(
      entries.filter((entry) => entry.profession === profession),
      ANNUAL_FISCAL_YEAR,
    ),
    [entries, profession],
  );
  const otherRecordedAnnualRevenue = Math.max(0, totalAnnual - selectedActivityAnnualRevenue);

  function handleStartOnboarding() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.ONBOARDED, 'true');
    } catch {
      // Ignora erro caso armazenamento esteja indisponível
    }
    setOnboarded(true);
  }

  function handleRegisterEntry(amount: number, description: string): boolean {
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

  function handleSaveEditedEntry(amount: number, description: string) {
    if (!entryToEdit) return;
    setEntries((prev) => prev.map((item) => item.id === entryToEdit.id ? { ...item, amount, description } : item));
    setEntryToEdit(null);
  }

  function handleConfirmDelete() {
    if (!entryToDelete) return;
    setEntries((prev) => prev.filter((item) => item.id !== entryToDelete.id));
    setEntryToDelete(null);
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
            profession={profession}
            totalAnnual={totalAnnual}
            fiscalYear={ANNUAL_FISCAL_YEAR}
            annualLimit={annualLimit}
            onOpenHistory={() => setIsHistoryOpen(true)}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
            onRegisterEntry={handleRegisterEntry}
          />
        )}

        <EligibilityAssessmentModal
          isOpen={isAssessmentOpen}
          onClose={() => setIsAssessmentOpen(false)}
          profession={profession}
          annualRevenue={selectedActivityAnnualRevenue}
          otherRecordedRevenue={otherRecordedAnnualRevenue}
          annualLimit={annualLimit}
          fiscalYear={ANNUAL_FISCAL_YEAR}
        />

        <ProfessionModal
          isOpen={isProfessionModalOpen}
          selectedProfession={profession}
          onSelect={(nextProfession) => setProfession(nextProfession)}
          onClose={() => setIsProfessionModalOpen(false)}
        />

        <HistoryDrawer
          isOpen={isHistoryOpen}
          entries={sortedEntries}
          onClose={() => setIsHistoryOpen(false)}
          onRequestDelete={(entry) => setEntryToDelete(entry)}
          onRequestEdit={(entry) => setEntryToEdit(entry)}
        />

        <EntryEditModal entry={entryToEdit} onCancel={() => setEntryToEdit(null)} onSave={handleSaveEditedEntry} />

        <DeleteConfirmModal
          entry={entryToDelete}
          onCancel={() => setEntryToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
}
