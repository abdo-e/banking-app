import { Component } from '@angular/core';
import { ClientService } from '../services/client.service';
import { Router } from '@angular/router';
import { Client } from '../models/client';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  x: String;
  accountType: string = ''; // Store selected account type
  formData = {
    first_name: '',
    last_name: '',
    number: '',
    mail: '',
    password: '',
    confirmPassword: '',
  }; // Store form input data

  accountDetails = {
    creationDate: '',
    cvv: 0,
    expiryDate: '',
  }; // Store generated account details

  constructor(private clientService: ClientService, private router: Router) { this.x = 'bonjour' }

  // Generate a random 3-digit CVV
  generateCVV(): number {
    return Math.floor(100 + Math.random() * 900); // Random 3-digit number
  }

  // Generate an expiry datetime (2 years from the current date and time)
  generateExpiryDateTime(): string {
    const currentDateTime = new Date();
    const expiryDateTime = new Date(currentDateTime);
    expiryDateTime.setFullYear(currentDateTime.getFullYear() + 2);
    return expiryDateTime.toISOString(); // Return in 'YYYY-MM-DDTHH:mm:ss.sssZ' format
  }

  // Handle form submission
  onSubmit() {
    // Validate form data
    if (
      !this.formData.first_name ||
      !this.formData.last_name ||
      !this.formData.number ||
      !this.formData.mail ||
      !this.formData.password ||
      !this.formData.confirmPassword
    ) {
      alert('Please fill out all required fields.');
      return;
    }

    if (this.formData.password !== this.formData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    // Proceed with account creation
    const currentDateTime = new Date().toISOString();
    this.accountDetails.creationDate = currentDateTime;
    this.accountDetails.cvv = this.generateCVV();
    this.accountDetails.expiryDate = this.generateExpiryDateTime();



    const newClient: Client = {
      account_password: Number(this.formData.password),

      first_name: this.formData.first_name,
      account_balance: 1000,
      cvv: this.accountDetails.cvv,
      date_ajout: new Date(this.accountDetails.creationDate),
      last_transaction: new Date(),


      expire: new Date(this.accountDetails.expiryDate),
      date_valid: new Date(this.accountDetails.creationDate),
      last_name: this.formData.last_name,
      numtel: Number(this.formData.number),


      mail: this.formData.mail,


    };
    console.log(this.formData);
    this.clientService.ajoutclient(newClient).subscribe(
      (response) => {
        console.log('Server response:', response);
        alert('Account created successfully!');
        this.router.navigate(['/login']);
      },
      (error) => {
        console.error('Payload sent to backend:', newClient);
        console.error('Error creating account:', error);
        alert(`An error occurred: ${error.message || 'Please try again.'}`);
      }
    );
  }
}