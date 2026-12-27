import { Component, input, output, signal } from '@angular/core';
import { CalculationHistory } from '../../models/calculation-history.model';

@Component({
  selector: 'app-calculation-history',
  templateUrl: './calculation-history.component.html',
  styleUrl: './calculation-history.component.scss',
})
export class CalculationHistoryComponent {
  readonly history = input.required<CalculationHistory[]>();
  readonly newestId = input<string | null>(null);

  readonly deleteItem = output<string>();
  readonly clearHistory = output<void>();

  readonly deletingIds = signal<Set<string>>(new Set());

  delete(id: string): void {
    if (this.deletingIds().has(id)) {
      return;
    }

    const nextDeletingIds = new Set(this.deletingIds());
    nextDeletingIds.add(id);
    this.deletingIds.set(nextDeletingIds);
    window.setTimeout(() => this.deleteItem.emit(id), 220);
  }

  clear(): void {
    if (this.history().length > 0 && window.confirm('Clear all calculation history?')) {
      this.clearHistory.emit();
    }
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 12,
      useGrouping: false,
    }).format(value);
  }
}
