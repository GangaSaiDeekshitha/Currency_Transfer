import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
 
@Injectable({
  providedIn: 'root'
})
export class WalletService {
 
  private apiUrl = 'http://localhost:8086/api/wallet';
 
  constructor(private http: HttpClient) {}
 
 createWallet(data: any): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/create-wallet`,
      data,
      { responseType: 'text' }  
    );
  }
 
  getMyWallets(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/manage-wallet`);
  }
  toggleWalletStatus(walletId: number) {
  return this.http.patch<any>(
    `${this.apiUrl}/toggle-status/${walletId}`,
    {}
  );
}

}