import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']

})
export class LoginComponent {

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', Validators.required)
  });

  errorMessage = '';

  constructor(
  private router: Router,
  private authService: AuthService
) {}

onLogin() {
  if (this.loginForm.invalid) return;

  this.authService.login(this.loginForm.value).subscribe({
    next: (res: any) => {

      localStorage.setItem('token', res.token);

      localStorage.setItem('username', res.name);
      this.authService.setStoredUsername(res.name);

      this.router.navigate(['/dashboard']);
    },
    error: () => {
      alert('Invalid email or password');
    }
  });
}




}
