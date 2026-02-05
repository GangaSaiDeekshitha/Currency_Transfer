import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Transaction {
  transactionId: number;
  fromAccountNumber: string;
  toAccountNumber: string;
  fromCurrency: string;
  toCurrency: string;
  debitAmount: number;
  creditAmount: number;
  transactionType: 'SELF_TRANSFER' | 'BENEFICIARY_TRANSFER';
  status: string;
  initiatedBy: string;
  remarks: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class TransactionApiService {

  private apiUrl = 'http://localhost:8088/api/transactions';

  constructor(private http: HttpClient) {}

  getMyTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/my`);
  }

  getWalletTransactions(accountNumber: string): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(
      `${this.apiUrl}/wallet/${accountNumber}`
    );
  }
  transfer(payload: any): Observable<any> {
  return this.http.post(
    `${this.apiUrl}/transfer`,
    payload,
          { responseType: 'text' }   

    
  );
}

}
