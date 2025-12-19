import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../models/client';
import { Observable } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  apiUrl = 'http://localhost:8080/clients';

  constructor(private http: HttpClient) { }

  supprimeClient(account_num: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${account_num}`);
  }

  modifierclient(accountNum: number, updatedClient: Partial<Client>): Observable<Client> {
    return this.http.patch<Client>(`${this.apiUrl}/${accountNum}`, updatedClient);
  }





  ajoutclient(client: Client): Observable<Client> {
    return this.http.post<Client>(this.apiUrl, client);
  }



  getclient(): Observable<Client[]> {
    return this.http.get<Client[]>(this.apiUrl);
  }



}
