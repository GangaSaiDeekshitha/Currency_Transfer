import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelfTransferComponent } from '../self-transfer/self-transfer.component';
import { TransferOthersComponent } from '../transfer-others/transfer-others.component';
import { TransactionApiService } from '../../Services/transaction.service';
type SendMoneyStep =
  | 'SELECT_TYPE'
  | 'SELF_TRANSFER'
  | 'TRANSFER_OTHERS'
  | 'REVIEW'
  | 'PROCESSING'
  | 'SUCCESS';
@Component({
  selector: 'app-send-money',
  standalone: true,
  imports: [
    CommonModule,
    SelfTransferComponent,
    TransferOthersComponent
  ],
  templateUrl: './send-money.component.html',
  styleUrls: ['./send-money.component.css']
})
export class SendMoneyComponent {
  currentStep: SendMoneyStep = 'SELECT_TYPE';
  transferType: 'SELF' | 'OTHERS' | null = null;
  reviewData: any = null;
  transactionId = '';
  today = new Date();
  constructor(private transactionService: TransactionApiService) {}
  showSelfTransfer() {
    this.currentStep = 'SELF_TRANSFER';
  }
  showTransferOthers() {
    this.currentStep = 'TRANSFER_OTHERS';
  }
  goBackToSelect() {
    this.currentStep = 'SELECT_TYPE';
  }
  goToReview(data: any, type: 'SELF' | 'OTHERS') {
    this.reviewData = data;
    this.transferType = type;
    this.currentStep = 'REVIEW';
  }
 confirmTransfer() {
  if (!this.reviewData) return;
  this.currentStep = 'PROCESSING';
  const payload: any = {
    fromAccountNumber: this.reviewData.fromWallet.accountNumber,
    fromCurrency: this.reviewData.fromWallet.currency,
    debitAmount: this.reviewData.youPay,
    fee: this.reviewData.fee,
    creditAmount: this.reviewData.convertedAmount,
    toCurrency:
      this.transferType === 'SELF'
        ? this.reviewData.toWallet.currency
        : this.reviewData.beneficiaryCurrency
  };
  if (this.transferType === 'SELF') {
    payload.toAccountNumber = this.reviewData.toWallet.accountNumber;
  } else {
    payload.beneficiaryId = this.reviewData.beneficiaryId;
  }
  this.transactionService.transfer(payload).subscribe({
    next: () => {
      this.transactionId = 'TXN' + Math.floor(Math.random() * 1000000000);
      this.currentStep = 'SUCCESS';
    },
    error: (err: any) => {
      console.error(err);
      alert(err?.error || 'Transfer failed');
      this.currentStep = 'REVIEW';
    }
  });
}
  goHome() {
    this.currentStep = 'SELECT_TYPE';
    this.transferType = null;
    this.reviewData = null;
    this.transactionId = '';
  }
  
  getCurrencySymbol(currency: string): string {
    switch (currency?.toLowerCase()) {
      case 'usd': return '$';
      case 'inr': return '₹';
      case 'eur': return '€';
      case 'gbp': return '£';
      default: return currency?.toUpperCase() || '';
    }
  }
  downloadReceipt() {
    if (!this.reviewData) return;
    const receiptText = `
TRANSFER RECEIPT
----------------------------
Transaction ID: ${this.transactionId}
Date: ${this.today.toLocaleString()}
Transfer Type: ${this.transferType}
FROM:
${this.reviewData.fromWallet.name}
${this.getCurrencySymbol(this.reviewData.fromWallet.currency)}
TO:
${this.reviewData.toWallet.name}
${this.getCurrencySymbol(this.reviewData.toWallet.currency)}
AMOUNT SENT:
${this.getCurrencySymbol(this.reviewData.fromWallet.currency)}
${this.reviewData.amount.toFixed(2)}
EXCHANGE RATE:
1 ${this.getCurrencySymbol(this.reviewData.fromWallet.currency)}
= ${this.reviewData.exchangeRate.toFixed(4)}
${this.getCurrencySymbol(this.reviewData.toWallet.currency)}
RECEIVER GETS:
${this.getCurrencySymbol(this.reviewData.toWallet.currency)}
${this.reviewData.convertedAmount.toFixed(2)}
FEE:
${this.getCurrencySymbol(this.reviewData.fromWallet.currency)}
${this.reviewData.fee.toFixed(2)}
TOTAL PAID:
${this.getCurrencySymbol(this.reviewData.fromWallet.currency)}
${this.reviewData.youPay.toFixed(2)}
STATUS: SUCCESS
----------------------------
Thank you for using Transfera
`;
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt_${this.transactionId}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
  }
}