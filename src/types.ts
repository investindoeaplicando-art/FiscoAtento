export interface ServiceEntry {
  id: string;
  amount: number;
  profession: string;
  description: string;
  createdAt: string;
}

// Ano de referência do termômetro fiscal apresentado nesta versão do aplicativo.
export const ANNUAL_FISCAL_YEAR = new Date().getFullYear();
// O limite fiscal é resolvido por exercício em src/utils/fiscal.ts.
// A lei exige receita INFERIOR a esse valor, não igual ou inferior.
export const MONTHLY_FREE_QUOTA = 15;

export const STORAGE_KEYS = {
  ONBOARDED: 'fisco_atento_onboarded',
  ENTRIES: 'fisco_atento_entries',
  PROFESSION: 'fisco_atento_profession',
  PRO_WAITLIST: 'fisco_atento_pro_interest',
  ACTIVITY_START_DATE: 'fisco_atento_activity_start_date',
} as const;
