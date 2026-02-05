import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  getProfile(): Observable<any> {
    return this.http.get(
      `${this.baseUrl}/view-profile`
    );
  }

  updateProfile(data: any) {
  return this.http.put(
    `${this.baseUrl}/profile/edit`,
    data,
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}

}
