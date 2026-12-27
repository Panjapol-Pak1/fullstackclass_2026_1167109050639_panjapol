import { Injectable } from '@angular/core';
import { CalculationHistory } from '../models/calculation-history.model';

@Injectable({ providedIn: 'root' })
export class CalculatorStorageService {
  private readonly storageKey = 'glass-calculator-history';

  load(): CalculationHistory[] {
    if (!this.canUseStorage()) {
      return [];
    }

    try {
      const rawHistory = window.localStorage.getItem(this.storageKey);
      if (!rawHistory) {
        return [];
      }

      const parsed: unknown = JSON.parse(rawHistory);
      if (!Array.isArray(parsed)) {
        return [];
      }

      return parsed
        .filter((item): item is CalculationHistory => this.isCalculationHistory(item))
        .map((item) => ({ ...item, createdAt: new Date(item.createdAt) }))
        .filter((item) => !Number.isNaN(item.createdAt.getTime()))
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    } catch {
      return [];
    }
  }

  save(history: CalculationHistory[]): void {
    if (!this.canUseStorage()) {
      return;
    }

    try {
      window.localStorage.setItem(this.storageKey, JSON.stringify(history));
    } catch {
      // Storage can be unavailable or full. The UI remains fully usable in memory.
    }
  }

  clear(): void {
    if (!this.canUseStorage()) {
      return;
    }

    try {
      window.localStorage.removeItem(this.storageKey);
    } catch {
      // Keep the in-memory UI state independent from storage failures.
    }
  }

  private canUseStorage(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }

  private isCalculationHistory(value: unknown): value is CalculationHistory {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const item = value as Record<string, unknown>;
    return (
      typeof item['id'] === 'string' &&
      typeof item['firstNumber'] === 'number' &&
      (item['operator'] === '+' ||
        item['operator'] === '-' ||
        item['operator'] === '*' ||
        item['operator'] === '/') &&
      typeof item['secondNumber'] === 'number' &&
      typeof item['result'] === 'number' &&
      typeof item['createdAt'] === 'string'
    );
  }
}
