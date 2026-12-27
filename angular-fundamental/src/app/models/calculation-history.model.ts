export type CalculatorOperator = '+' | '-' | '*' | '/';

export interface CalculationHistory {
  id: string;
  firstNumber: number;
  operator: CalculatorOperator;
  secondNumber: number;
  result: number;
  createdAt: Date;
}

export interface CalculationRequest {
  firstNumber: number;
  operator: CalculatorOperator;
  secondNumber: number;
}
