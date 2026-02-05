import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BeneficiaryService } from '../../Services/beneficiary.service';
import { Beneficiary } from '../../models/beneficiary.model';


@Component({
  selector: 'app-beneficiary-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beneficiary-list.component.html',
  styleUrl: './beneficiary-list.component.css'

})
export class BeneficiaryListComponent implements OnInit {

  beneficiaries: Beneficiary[] = [];

  constructor(
    private service: BeneficiaryService,
    private router: Router    
  ) {}

  ngOnInit(): void {
  if (!localStorage.getItem('token')) {
    this.router.navigate(['/login']);
    return;
  }
  this.loadBeneficiaries();
}


loadBeneficiaries(): void {
  this.service.getAllBeneficiaries().subscribe({
    next: (data) => this.beneficiaries = data,
    error: (err) => console.error(err)
  });
}

deactivate(id: number): void {
  if (!confirm('Are you sure you want to deactivate this beneficiary?')) {
    return;
  }

  this.service.deactivateBeneficiary(id).subscribe({
    next: () => this.loadBeneficiaries(),
    error: err => alert('Failed to deactivate')
  });
}

reactivate(id: number): void {
  if (!confirm('Are you sure you want to reactivate this beneficiary?')) {
    return;
  }

  this.service.activateBeneficiary(id).subscribe({
    next: () => this.loadBeneficiaries(),
    error: err => alert('Failed to reactivate')
  });
}



  goToAddBeneficiary(): void {
    this.router.navigate(['/add-beneficiary']);
  }
}
