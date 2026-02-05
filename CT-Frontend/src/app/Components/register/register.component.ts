import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors,
  ReactiveFormsModule
} from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']

})
export class RegisterComponent {

  showTerms = false;

  registerForm = new FormGroup(
    {
      username: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/)]),
      phone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
      dob: new FormControl('', [Validators.required, this.dobValidator]),
      gender: new FormControl('', Validators.required),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/
        )
      ]),
      confirmPassword: new FormControl('', Validators.required),
      terms: new FormControl(false, Validators.requiredTrue)
    },
    { validators: this.passwordMatchValidator }
  );

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const pass = control.get('password')?.value;
    const confirm = control.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordMismatch: true };
  }

  dobValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    return new Date(control.value) > new Date() ? { futureDate: true } : null;
  }

  limitPhone(event: any) {
    const value = event.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    this.phone.setValue(value);
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const formData = {
  name: this.registerForm.value.username,
  email: this.registerForm.value.email,
  password: this.registerForm.value.password,
  gender: this.registerForm.value.gender,
  dob: this.registerForm.value.dob,
  phone: this.registerForm.value.phone  
};



    this.authService.register(formData).subscribe({
      next: (res: string) => {
        alert(res); 
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error || 'Registration failed');
      }
    });
  }

  get username() { return this.registerForm.get('username')!; }
  get email() { return this.registerForm.get('email')!; }
  get phone() { return this.registerForm.get('phone')!; }
  get dob() { return this.registerForm.get('dob')!; }
  get password() { return this.registerForm.get('password')!; }
  get confirmPassword() { return this.registerForm.get('confirmPassword')!; }

  hasUppercase() { return /[A-Z]/.test(this.password.value || ''); }
  hasLowercase() { return /[a-z]/.test(this.password.value || ''); }
  hasNumber() { return /[0-9]/.test(this.password.value || ''); }
  hasSpecialChar() { return /[@$!%*?&]/.test(this.password.value || ''); }
  hasValidLength() {
    const len = this.password.value?.length || 0;
    return len >= 8 && len <= 15;
  }
}

