import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletService } from '../../Services/wallet.service';
import { HttpClient } from '@angular/common/http';


interface Wallet {
  id: number;
  accountNumber: string;
  currency: string;
  nickname: string;
  status: string;
}

interface Beneficiary {
  beneficiaryId: number;
  name: string;
  bankAccountNo: string;
  currencyCode: string;
}


@Component({
  selector: 'app-transfer-others',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transfer-others.component.html'
})
export class TransferOthersComponent implements OnInit {

  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<any>();

  wallets: Wallet[] = [];
  beneficiaries: Beneficiary[] = [];

  fromWalletId: number | null = null;
  beneficiaryId: number | null = null;
  amount = 0;

  exchangeRates: any = {};
  fee = 75;

  constructor(
    private walletService: WalletService,
    private http: HttpClient
  ) {}


  ngOnInit(): void {
    this.loadWallets();
    this.loadBeneficiaries();
  }


  loadWallets() {
    this.walletService.getMyWallets().subscribe({
      next: data => {
        this.wallets = data.filter(w => w.status === 'ACTIVE');
      },
      error: () => alert('Failed to load wallets')
    });
  }

  loadBeneficiaries() {
    this.http.get<Beneficiary[]>(
      'http://localhost:8085/api/beneficiaries/active'
    ).subscribe({
      next: data => this.beneficiaries = data,
      error: () => alert('Failed to load beneficiaries')
    });
  }


  get fromWallet(): Wallet | undefined {
    return this.wallets.find(w => w.id === this.fromWalletId);
  }

  get beneficiary(): Beneficiary | undefined {
    return this.beneficiaries.find(
      b => b.beneficiaryId === this.beneficiaryId
    );
  }


  loadRates() {
    if (!this.fromWallet) return;

    const base = this.fromWallet.currency.toLowerCase();

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`
    )
      .then(res => res.json())
      .then(data => this.exchangeRates = data[base]);
  }

  get exchangeRate(): number {
    if (
      !this.fromWallet ||
      !this.beneficiary ||
      !this.beneficiary.currencyCode
    ) {
      return 0;
    }

    if (this.fromWallet.currency === this.beneficiary.currencyCode) {
      return 1;
    }

    return (
      this.exchangeRates[
        this.beneficiary.currencyCode.toLowerCase()
      ] || 0
    );
  }


  get convertedAmount(): number {
    return this.amount * this.exchangeRate;
  }

  get youPay(): number {
    return this.amount + this.fee;
  }


  onContinue() {
    if (!this.fromWallet || !this.beneficiary) return;

    this.continue.emit({
      fromWallet: this.fromWallet,
      beneficiaryId: this.beneficiary.beneficiaryId,
      toWallet: {
        accountNumber: this.beneficiary.bankAccountNo,
        currency: this.beneficiary.currencyCode
      },
      amount: this.amount,
      exchangeRate: this.exchangeRate,
      convertedAmount: this.convertedAmount,
      fee: this.fee,
      youPay: this.youPay
    });
  }
}
