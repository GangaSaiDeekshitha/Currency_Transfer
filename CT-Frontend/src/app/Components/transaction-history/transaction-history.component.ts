import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Transaction,
  TransactionApiService
} from '../../Services/transaction.service';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transaction-history.component.html',
  styleUrls: ['./transaction-history.component.css']

})
export class TransactionHistoryComponent implements OnInit {

  transactions: Transaction[] = [];

  searchText = '';
  selectedType = 'All';
  selectedCurrency = 'All';

  constructor(
    private transactionService: TransactionApiService
  ) {}

  ngOnInit(): void {
    this.loadMyTransactions();
  }

  loadMyTransactions() {
    this.transactionService.getMyTransactions()
      .subscribe({
        next: (data) => this.transactions = data,
        error: () => alert('Failed to load transactions')
      });
  }

  get filteredTransactions(): Transaction[] {
    return this.transactions.filter(txn => {

      const searchMatch =
        this.searchText === '' ||
        txn.fromAccountNumber.includes(this.searchText) ||
        txn.toAccountNumber.includes(this.searchText);

      const typeMatch =
        this.selectedType === 'All' ||
        (this.selectedType === 'Self Transfer' &&
          txn.transactionType === 'SELF_TRANSFER') ||
        (this.selectedType === 'Transfer to Others' &&
          txn.transactionType === 'BENEFICIARY_TRANSFER');

      const currencyMatch =
        this.selectedCurrency === 'All' ||
        txn.fromCurrency === this.selectedCurrency ||
        txn.toCurrency === this.selectedCurrency;

      return searchMatch && typeMatch && currencyMatch;
    });
  }

  getTimeAgo(date: string): string {
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return `${hours} hrs ago`;
    return `${days} days ago`;
  }
}
