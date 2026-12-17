export interface ServiceEntry {
  id: string;
  amount: number;
  profession: string;
  description: string;
  createdAt: string;
}

// Ano de referência do termômetro fiscal apresentado nesta versão do aplicativo.
export const ANNUAL_FISCAL_YEAR = new Date().getFullYear();

export const STORAGE_KEYS = {
  ONBOARDED: 'fisco_atento_onboarded',
  ENTRIES: 'fisco_atento_entries',
  PROFESSION: 'fisco_atento_profession',
} as const;
