export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  nmls?: string;
}

export interface CalculatorState {
  propertyType: 'SFH' | 'Condo';
  homePrice: number;
  downPayment: number;
  interestRate: number;
  loanTerm: number; // in years
}

export interface MonthlyPaymentData {
  principalAndInterest: number;
  taxes: number;
  insurance: number;
  hoa: number;
  total: number;
}