export interface Beneficiary {
  beneficiaryId: number;
  name: string;
  bankAccountNo: string;
  bankCode: string;
  currencyCode: string;
  country: string;
  status: 'ACTIVE' | 'INACTIVE';
}
 