import { Component, inject, signal } from '@angular/core';
import { CalculatorFormComponent } from '../components/calculator-form/calculator-form.component';
import { CalculationHistoryComponent } from '../components/calculation-history/calculation-history.component';
import {
  CalculationHistory,
  CalculationRequest,
} from '../models/calculation-history.model';
import { CalculatorStorageService } from '../services/calculator-storage.service';

@Component({
  selector: 'app-calculator',
  imports: [CalculatorFormComponent, CalculationHistoryComponent],
  templateUrl: './calculator.component.html',
  styleUrl: './calculator.component.scss',
})
export class CalculatorComponent {
  private readonly storage = inject(CalculatorStorageService);

  readonly history = signal<CalculationHistory[]>(this.storage.load());
  readonly newestId = signal<string | null>(null);

  calculate(request: CalculationRequest): void {
    let result: number;

    switch (request.operator) {
      case '+':
        result = request.firstNumber + request.secondNumber;
        break;
      case '-':
        result = request.firstNumber - request.secondNumber;
        break;
      case '*':
        result = request.firstNumber * request.secondNumber;
        break;
      case '/':
        if (request.secondNumber === 0) {
          return;
        }
        result = request.firstNumber / request.secondNumber;
        break;
    }

    if (!Number.isFinite(result)) {
      return;
    }

    result = Number(result.toPrecision(12));
    const record: CalculationHistory = {
      id: this.createId(),
      firstNumber: request.firstNumber,
      operator: request.operator,
      secondNumber: request.secondNumber,
      result,
      createdAt: new Date(),
    };

    const nextHistory = [record, ...this.history()];
    this.history.set(nextHistory);
    this.newestId.set(record.id);
    this.storage.save(nextHistory);
  }

  deleteItem(id: string): void {
    const nextHistory = this.history().filter((item) => item.id !== id);
    this.history.set(nextHistory);
    this.newestId.set(null);
    this.storage.save(nextHistory);
  }

  clearHistory(): void {
    this.history.set([]);
    this.newestId.set(null);
    this.storage.clear();
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
