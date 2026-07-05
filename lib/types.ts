export type IncomeType = "sale" | "maintenance";

export interface Client {
  id: string;
  name: string;
  monthlyFee: number;
  active: boolean;
  notes?: string;
  createdAt: string;
}

export interface Income {
  id: string;
  type: IncomeType;
  clientId?: string;
  description: string;
  amount: number;
  date: string; // ISO date (yyyy-mm-dd)
  monthRef: string; // "YYYY-MM"
  createdAt: string;
}

export interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string; // ISO date (yyyy-mm-dd)
  createdAt: string;
}

export const EXPENSE_CATEGORIES = [
  "Hosting",
  "Dominio",
  "Herramientas",
  "Publicidad",
  "Otro",
] as const;
