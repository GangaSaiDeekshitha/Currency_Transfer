import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../Services/user.service';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']

})
export class EditProfileComponent implements OnInit {

  profileForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.profileForm = this.fb.group({

      name: ['', Validators.required],
      gender: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],

      email: [{ value: '', disabled: true }],
      dob: [{ value: '', disabled: true }]
    });

    this.userService.getProfile().subscribe({
      next: (user: any) => {
        this.profileForm.patchValue({
          name: user.name,
          gender: user.gender,
          phone: user.phone,
          email: user.email,
          dob: user.dob
        });
      },
      error: (err) => {
        console.error('Failed to load profile', err);
      }
    });
  }

  get name() {
    return this.profileForm.get('name');
  }

  get gender() {
    return this.profileForm.get('gender');
  }

  get phone() {
    return this.profileForm.get('phone');
  }

  update(): void {

    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const payload = {
      name: this.name?.value,
      gender: this.gender?.value,
      phone: this.phone?.value
    };

    this.userService.updateProfile(payload).subscribe({
      next: () => {
        alert('Profile updated successfully');
        this.router.navigate(['/view-profile']);
      },
      error: (err) => {
        alert('Profile update failed');
        console.error(err);
      }
    });
  }
}
