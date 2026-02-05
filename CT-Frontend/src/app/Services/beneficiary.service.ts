import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Beneficiary } from '../models/beneficiary.model';

@Injectable({
  providedIn: 'root'
})
export class BeneficiaryService {

  private baseUrl = 'http://localhost:8085/api/beneficiaries';

  constructor(private http: HttpClient) {}

  getAllBeneficiaries(): Observable<Beneficiary[]> {
    return this.http.get<Beneficiary[]>(this.baseUrl);
  }

  addBeneficiary(data: any): Observable<any> {
  return this.http.post(this.baseUrl, data, {
    responseType: 'text'
  });
}
  deactivateBeneficiary(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/deactivate`, {});
  }

  activateBeneficiary(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/activate`, {});
  }
}
