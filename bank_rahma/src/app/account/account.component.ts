import { Component, OnInit } from '@angular/core';
import { ClientService } from '../services/client.service';
import { Client } from '../models/client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit {
  nom: string = '';                   
  account_num: number | undefined;    
  account_balance: number = 1000;        
  cvv: number = 0;                   
  expire: Date | undefined;        
  dateAjout: Date | undefined;     
  lastTransaction: Date | undefined;
  transferAmount: number = 0;        
  date_valid: Date | undefined;  

  constructor(private clientService: ClientService, private router: Router) {}

  ngOnInit(): void {
    this.fetchUserDetails();
  }


  fetchUserDetails() {
    const loggedInAccountNum = sessionStorage.getItem('loggedInAccount');
    if (loggedInAccountNum) {
      this.clientService.getclient().subscribe(
        (clients: Client[]) => {
          const client = clients.find((c) => c.account_num === +loggedInAccountNum); 
          if (client) {
            this.nom = client.first_name;
            this.account_num = client.account_num;
            this.account_balance = client.account_balance;
            this.cvv = client.cvv;
            this.expire = client.expire;
            this.dateAjout = client.date_ajout;
            this.lastTransaction = client.last_transaction;
            this.date_valid = client.date_valid;
          } else {
            console.error('Client not found for account number:', loggedInAccountNum);
            alert('Client details could not be fetched.');
          }
        },
        (error) => {
          console.error('Error fetching clients:', error);
          alert('Error fetching client details. Please try again later.');
        }
      );
    } else {
      this.router.navigate(['/login']);
    }
  }

  submitNameChange(): void {
    if (!this.nom.trim()) {
      alert('Please enter a valid name.');
      return;
    }

    if (this.account_num) {
      const updatedClient: Partial<Client> = {
        first_name: this.nom, 
      };

      this.clientService.modifierclient(this.account_num, updatedClient).subscribe(
        (response) => {
          alert('Name updated successfully!');
          this.fetchUserDetails(); 
        },
        (error) => {
          console.error('Failed to update name:', error);
          alert('Error: ' + (error.error?.message || 'Failed to update name.'));
        }
      );
    } else {
      alert('Account number is undefined.');
    }
  }

  // Delete the account
  deleteAccount() {
    if (!this.account_num) {
      alert('Account number is undefined. Please try again.');
      return;
    }

    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      this.clientService.supprimeClient(this.account_num).subscribe(
        () => {
          alert('Account deleted successfully.');
          sessionStorage.clear(); 
          this.router.navigate(['/login']); 
        },
        (error) => {
          console.error(error);
          alert('An error occurred while deleting the account.');
        }
      );
    }
  }
}
