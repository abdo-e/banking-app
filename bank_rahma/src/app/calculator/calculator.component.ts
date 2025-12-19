import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css']
})
export class CalculatorComponent {
  loanAmount: number = 0;
  duration: number = 0; 
  annualInterestRate: number = 0; 
  monthlyPayment: number | null = null;

  calculateMonthlyPayment(): void {
    if (this.loanAmount > 0 && this.duration > 0 && this.annualInterestRate > 0) {
      const monthlyRate = this.annualInterestRate / 100 / 12;
      this.monthlyPayment = (this.loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -this.duration));
    } else {
      this.monthlyPayment = null;
      alert('Please enter positive values for all fields.');
    }
  }
}