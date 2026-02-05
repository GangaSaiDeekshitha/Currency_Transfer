import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService } from '../../Services/wallet.service';

@Component({
  selector: 'app-manage-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-wallet.component.html',
  styleUrls: ['./manage-wallet.component.css']

})
export class ManageWalletComponent implements OnInit {

  wallets: any[] = [];
  loading = true;

  constructor(private walletService: WalletService) {}

  ngOnInit() {
    this.loadWallets();
  }

  loadWallets() {
    this.walletService.getMyWallets().subscribe({
      next: (data) => {
        this.wallets = data;
        this.loading = false;
      },
      error: () => {
        alert('Failed to load wallets');
        this.loading = false;
      }
    });
  }

  toggleStatus(wallet: any) {

  const nextState =
    wallet.status === 'ACTIVE' ? 'pause' : 'activate';

  const confirmed = confirm(
    `Are you sure you want to ${nextState} this wallet?`
  );

  if (!confirmed) {
    return;
  }

  this.walletService.toggleWalletStatus(wallet.id).subscribe({
    next: (res) => {
      wallet.status = res.status;
    },
    error: () => {
      alert('Failed to update wallet status');
    }
  });
}



  viewWallet(wallet: any) {
    if (wallet.status !== 'ACTIVE') return;
    console.log('Viewing wallet:', wallet);
  }

  viewTransactions(wallet: any) {
  if (wallet.status !== 'ACTIVE') return;

  window.location.href =
    `/transaction-history?account=${wallet.accountNumber}`;
}

  trackByWalletId(index: number, wallet: any): number {
  return wallet.id;
}

}
