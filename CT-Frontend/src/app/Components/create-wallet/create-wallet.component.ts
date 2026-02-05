import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WalletService } from '../../Services/wallet.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-create-wallet',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './create-wallet.component.html',
  styleUrls: ['./create-wallet.component.css']

})
export class CreateWalletComponent {

  walletCreated = false;
  message = '';

  walletForm = new FormGroup({
    currency: new FormControl('', Validators.required),
    accountNumber: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{12}$')
    ]),
    nickname: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    initialBalance: new FormControl(
      { value: '', disabled: true },   
      [Validators.required, Validators.min(0)]
    ),
    purpose: new FormControl('')
  });

  constructor(
    private walletService: WalletService,
    private router: Router,
    private http: HttpClient
  ) {

    this.accountNumber.valueChanges.subscribe(value => {
      if (this.accountNumber.valid) {
        this.fetchAccountBalance(value!);
      } else {
        this.initialBalance.reset();
      }
    });
  }

  fetchAccountBalance(accountNumber: string) {
    this.http.get<any>(
      `http://localhost:8086/api/wallet/account/${accountNumber}`
    ).subscribe({
      next: (res) => {
        this.initialBalance.setValue(res.balance);
      },
      error: (err) => {
        this.initialBalance.reset();
        this.message = err.error || 'Invalid account number. Account does not exist';
        this.walletCreated = false;
      }
    });
  }

  onSubmit() {
    if (this.walletForm.invalid) {
      this.walletForm.markAllAsTouched();
      return;
    }

    this.walletService.createWallet(this.walletForm.getRawValue()).subscribe({
      next: (res) => {
        this.message = res;
        this.walletCreated = true;

        setTimeout(() => {
          this.walletForm.reset();
          this.router.navigate(['/manage-wallet']);
        }, 1200);
      },
      error: (err) => {
        this.message = err.error || 'Wallet creation failed';
        this.walletCreated = false;
      }
    });
  }

  get currency() { return this.walletForm.get('currency')!; }
  get accountNumber() { return this.walletForm.get('accountNumber')!; }
  get nickname() { return this.walletForm.get('nickname')!; }
  get initialBalance() { return this.walletForm.get('initialBalance')!; }
  get purpose() { return this.walletForm.get('purpose')!; }
}
