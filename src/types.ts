export interface ServiceEntry {
  id: string;
  amount: number;
  profession: string;
  description: string;
  createdAt: string;
}

// Ano de referência do termômetro fiscal apresentado nesta versão do aplicativo.
export const ANNUAL_FISCAL_YEAR = 2027;
// Em 2027, o limite MEI é R$ 110 mil; a referência do nanoempreendedor é 50%.
// A lei exige receita INFERIOR a esse valor, não igual ou inferior.
export const ANNUAL_LIMIT = 55000;
export const MEI_STARTUP_MONTHLY_LIMIT = 9166.67;
export const MONTHLY_FREE_QUOTA = 15;

export const STORAGE_KEYS = {
  ONBOARDED: 'fisco_atento_onboarded',
  ENTRIES: 'fisco_atento_entries',
  PROFESSION: 'fisco_atento_profession',
  PRO_WAITLIST: 'fisco_atento_pro_interest',
  ACTIVITY_START_DATE: 'fisco_atento_activity_start_date',
} as const;
