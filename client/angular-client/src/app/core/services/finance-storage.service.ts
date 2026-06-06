import { Injectable } from "@angular/core";
import { Budget, Expense } from "../models";

const EXPENSES_KEY = "pfm_expenses";
const BUDGETS_KEY = "pfm_budgets";

@Injectable({ providedIn: "root" })
export class FinanceStorageService {
  getExpenses(): Expense[] {
    return this.read<Expense[]>(EXPENSES_KEY, []);
  }

  saveExpenses(expenses: Expense[]): void {
    localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
  }

  getBudgets(): Budget[] {
    return this.read<Budget[]>(BUDGETS_KEY, []);
  }

  saveBudgets(budgets: Budget[]): void {
    localStorage.setItem(BUDGETS_KEY, JSON.stringify(budgets));
  }

  private read<T>(key: string, fallback: T): T {
    const value = localStorage.getItem(key);
    if (!value) {
      return fallback;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
}
