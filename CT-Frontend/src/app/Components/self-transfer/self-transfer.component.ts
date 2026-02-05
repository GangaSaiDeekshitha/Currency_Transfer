import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { WalletService } from '../../Services/wallet.service';

interface Wallet {
  id: number;
  accountNumber: string;
  currency: string;
  balance: number;
  nickname: string;
  status: string;
}

@Component({
  selector: 'app-self-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './self-transfer.component.html',
  styleUrls: ['./self-transfer.component.css']
})
export class SelfTransferComponent implements OnInit {

  @Output() back = new EventEmitter<void>();
  @Output() continue = new EventEmitter<any>();

  wallets: Wallet[] = [];

  fromWalletId: number | null = null;
  toWalletId: number | null = null;
  amount = 0;

  exchangeRates: any = {};
  fee = 50;

  constructor(private walletService: WalletService) {}

  ngOnInit(): void {
    this.loadWallets();
  }

  loadWallets() {
    this.walletService.getMyWallets().subscribe({
      next: (data) => {
        this.wallets = data.filter(w => w.status === 'ACTIVE');
      },
      error: () => alert('Failed to load wallets')
    });
  }

  refreshWalletsAfterTransfer() {
    this.loadWallets();
    this.fromWalletId = null;
    this.toWalletId = null;
    this.amount = 0;
  }

  get fromWallet() {
    return this.wallets.find(w => w.id === this.fromWalletId);
  }

  get toWallet() {
    return this.wallets.find(w => w.id === this.toWalletId);
  }

  get filteredToWallets(): Wallet[] {
    if (!this.fromWalletId) return this.wallets;
    return this.wallets.filter(w => w.id !== this.fromWalletId);
  }

  loadRates() {
    if (!this.fromWallet) return;

    if (this.toWalletId === this.fromWalletId) {
      this.toWalletId = null;
    }

    const base = this.fromWallet.currency.toLowerCase();

    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`
    )
      .then(res => res.json())
      .then(data => this.exchangeRates = data[base]);
  }

  get exchangeRate(): number {
    if (!this.fromWallet || !this.toWallet) return 0;
    if (this.fromWallet.currency === this.toWallet.currency) return 1;
    return this.exchangeRates[this.toWallet.currency.toLowerCase()] || 0;
  }

  get convertedAmount(): number {
    return this.amount * this.exchangeRate;
  }

  get youPay(): number {
    return this.amount + this.fee;
  }

  validateAmount() {
    if (this.amount < 0) this.amount = 0;
  }

  onContinue() {
    if (!this.fromWallet || !this.toWallet) return;

    this.continue.emit({
      fromWallet: this.fromWallet,
      toWallet: this.toWallet,
      amount: this.amount,
      exchangeRate: this.exchangeRate,
      convertedAmount: this.convertedAmount,
      fee: this.fee,
      youPay: this.youPay
    });
  }
}
