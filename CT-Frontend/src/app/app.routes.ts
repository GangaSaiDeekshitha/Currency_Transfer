import { Routes } from '@angular/router';

import { WelcomeComponent } from './Components/welcome/welcome.component';
import { LoginComponent } from './Components/login/login.component';
import { RegisterComponent } from './Components/register/register.component';
import { DashboardComponent } from './Components/dashboard/dashboard.component';

import { CreateWalletComponent } from './Components/create-wallet/create-wallet.component';
import { ManageWalletComponent } from './Components/manage-wallet/manage-wallet.component';

import { BeneficiaryListComponent } from './Components/beneficiary-list/beneficiary-list.component';
import { AddBeneficiaryComponent } from './Components/add-beneficiary/add-beneficiary.component';
import { ViewProfileComponent } from './Components/view-profile/view-profile.component';
import { EditProfileComponent } from './Components/edit-profile/edit-profile.component';
import { SendMoneyComponent } from './Components/send-money/send-money.component';
import { TransactionHistoryComponent } from './Components/transaction-history/transaction-history.component';

export const routes: Routes = [
  { path: '', component: WelcomeComponent },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'dashboard', component: DashboardComponent },

  { path: 'create-wallet', component: CreateWalletComponent },
  { path: 'manage-wallet', component: ManageWalletComponent },

  { path: 'beneficiary-list', component: BeneficiaryListComponent },
  { path: 'add-beneficiary', component: AddBeneficiaryComponent },
  { path: 'view-profile', component: ViewProfileComponent },
  { path: 'edit-profile', component: EditProfileComponent },
  { path: 'register/terms', component: RegisterComponent },
  { path: 'send-money', component: SendMoneyComponent },
  { path: 'transaction-history', component: TransactionHistoryComponent},
  { path: '**', redirectTo: '' }
];
