import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  CalculationRequest,
  CalculatorOperator,
} from '../../models/calculation-history.model';

@Component({
  selector: 'app-calculator-form',
  imports: [FormsModule],
  templateUrl: './calculator-form.component.html',
  styleUrl: './calculator-form.component.scss',
})
export class CalculatorFormComponent {
  firstNumber = '';
  operator: CalculatorOperator | '' = '+';
  secondNumber = '';
  errorMessage = '';

  readonly calculate = output<CalculationRequest>();

  submit(): void {
    this.errorMessage = '';

    if (!this.firstNumber.trim() || !this.secondNumber.trim()) {
      this.errorMessage = 'Please enter both numbers.';
      return;
    }

    const firstNumber = Number(this.firstNumber);
    const secondNumber = Number(this.secondNumber);

    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
      this.errorMessage = 'Please enter valid numeric values.';
      return;
    }

    if (!this.operator) {
      this.errorMessage = 'Please select an operator.';
      return;
    }

    if (this.operator === '/' && secondNumber === 0) {
      this.errorMessage = 'Cannot divide by zero.';
      return;
    }

    this.calculate.emit({
      firstNumber,
      operator: this.operator,
      secondNumber,
    });
  }
}
