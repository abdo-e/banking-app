import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ClientService } from '../services/client.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  accountNum: string = '';
  password: number = 0;

  constructor(private clientService: ClientService, private router: Router) { }


  onSubmit(): void {
    if (this.accountNum && this.password) {
      this.clientService.getclient().subscribe(
        (clients) => {

          const client = clients.find(
            (c) => c.account_num === +this.accountNum && c.account_password === +this.password
          );

          if (client) {

            sessionStorage.setItem('loggedInAccount', this.accountNum);


            this.router.navigate(['/account']);
          } else {
            alert('Invalid account number or password');
          }
        },
        (error) => {
          console.error('Error fetching clients:', error);
          alert('An error occurred while processing your request.');
        }
      );
    } else {
      alert('Please enter both account number and password');
    }
  }
}
