import { Component } from '@angular/core';

@Component({
  selector: 'app-converter',
  templateUrl: './converter.component.html',
  styleUrls: ['./converter.component.css']
})
export class ConverterComponent {
  amount!: number ; 
  currencyFrom: string = 'TND'; 
  currencyTo: string = 'EUR'; 
  conversionResult: number | null = null; 
  conversionRate: number = 0; 

  onSwitch() { 
    [this.currencyFrom, this.currencyTo] = [this.currencyTo, this.currencyFrom]; 
    
    this.onSubmit(); 
  } 

  
  onSubmit() { 
    const rates: { [key: string]: number } = { 
      EUR: 3.370, 
      USD: 2.947, 
      QAR: 0.813, 
      SAR: 0.785, 
      GBP: 4.043, 
      CAD: 2.222, 
      CHF: 3.233, 
      AED: 0.802, 
      KWD: 0.094, 
      BHD: 0.111, 
      JPY: 0.028, 
      SEK: 0.31, 
      DKK: 0.445, 
      NOK: 0.419, 
      CNY: 0.451,
      TND: 3.315
    }; 
    
    this.conversionRate = rates[this.currencyTo as keyof typeof rates] || 0; 

    if (this.currencyFrom === 'TND') {
      this.conversionResult = this.amount / this.conversionRate;
    } else if (this.currencyTo === 'TND') {
      this.conversionResult = this.amount * this.conversionRate;
    } else {
      this.conversionResult = this.amount * this.conversionRate;
    }
  }

}
