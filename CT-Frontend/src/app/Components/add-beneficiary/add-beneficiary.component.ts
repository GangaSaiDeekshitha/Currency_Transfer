import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { BeneficiaryService } from '../../Services/beneficiary.service';

@Component({
  selector: 'app-add-beneficiary',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-beneficiary.component.html',
  styleUrl: './add-beneficiary.component.css'

})
export class AddBeneficiaryComponent implements OnInit {

  beneficiaryForm!: FormGroup;

  // Dropdown values
  currencies: string[] = ['USD', 'EUR', 'GBP', 'INR', 'JPY'];
  countries: string[] = ['India', 'USA', 'UK', 'Japan', 'Germany'];

  constructor(
    private fb: FormBuilder,
    private service: BeneficiaryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.beneficiaryForm = this.fb.group({
      name: [
        '',
        [Validators.required, Validators.pattern('^[a-zA-Z ]{3,}$')]
      ],
      bankAccountNo: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{9,18}$')]
      ],
      bankCode: [
        '',
        [Validators.required, Validators.pattern('^[A-Za-z0-9]{4,11}$')]
      ],
      currencyCode: ['', Validators.required],
      country: ['', Validators.required]
    });
  }

  // ---------- Getters ----------
  get name() {
    return this.beneficiaryForm.get('name');
  }

  get bankAccountNo() {
    return this.beneficiaryForm.get('bankAccountNo');
  }

  get bankCode() {
    return this.beneficiaryForm.get('bankCode');
  }

  get currencyCode() {
    return this.beneficiaryForm.get('currencyCode');
  }

  get country() {
    return this.beneficiaryForm.get('country');
  }
  // ----------------------------

  submit(): void {

    if (this.beneficiaryForm.invalid) {
      this.beneficiaryForm.markAllAsTouched();
      return;
    }

    console.log('Adding beneficiary:', this.beneficiaryForm.value);

    this.service.addBeneficiary(this.beneficiaryForm.value)
      .subscribe({
        next: () => {
          alert('Beneficiary added successfully');
          this.router.navigate(['/beneficiary-list']);
        },
        error: (err) => {
  console.error(err);

  if (err.status === 400 && err.error === 'Bank account number already exists') {
    alert('Bank account number already exists');
  } else {
    alert('Failed to add beneficiary');
  }
}


      });
  }
}
