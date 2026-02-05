import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { LoginResponse } from '../models/login-response.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/auth';

  private userNameSource = new BehaviorSubject<string>('');
  userName$ = this.userNameSource.asObservable();

  constructor(private http: HttpClient) {
    const storedName = localStorage.getItem('username');
    if (storedName) {
      this.userNameSource.next(storedName);
    }
  }

  register(data: any): Observable<string> {
    return this.http.post(
      `${this.apiUrl}/register`,
      data,
      { responseType: 'text' }   // 🔥 THIS fixes [object Object]
    );
  }

  login(data: any): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data).pipe(
      tap((res: LoginResponse) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('username', res.name);
        this.userNameSource.next(res.name);
      })
    );
  }

  getUserName(): string {
    return this.userNameSource.value;
  }

  setStoredUsername(name: string) {
    localStorage.setItem('username', name);
    this.userNameSource.next(name);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.userNameSource.next('');
  }
}

