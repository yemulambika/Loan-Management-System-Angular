export type UserRole = "admin" | "borrower" | "sales" | "sanction" | "disbursement" | "collection";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface RegisterResponse {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  stage?: string;
}

export interface AuthSession {
  token: string;
  role: UserRole;
}

export type EmploymentType = "Salaried" | "Self Employed" | "Unemployed";
export type LoanStatus = "APPLIED" | "PENDING" | "SANCTIONED" | "DISBURSED" | "CLOSED" | "REJECTED";

export interface PersonalDetailsRequest {
  fullName: string;
  pan: string;
  dob: string;
  monthlySalary: number;
  employmentMode: EmploymentType;
}

export interface LoanApplicationRequest {
  amount: number;
  tenure: number;
  interestRate: number;
  loanId?: string;
}

export interface Loan {
  _id: string;
  borrower?: string | { _id?: string; fullName?: string; email?: string; stage?: string; lastActive?: string };
  fullName: string;
  pan: string;
  dob: string;
  monthlySalary: number;
  employmentMode: EmploymentType;
  amount?: number;
  tenure?: number;
  interestRate?: number;
  interest?: number;
  totalRepayment?: number;
  paidAmount: number;
  status: LoanStatus;
  stage?: string;
  rejectionReason?: string;
  documents?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface PaymentRequest {
  loanId: string;
  utrNumber: string;
  amount: number;
  date?: string;
}

export interface Payment {
  id: string;
  loanId: Loan | string;
  utrNumber: string;
  amount: number;
  date?: string;
  createdAt?: string;
}

export interface DashboardStats {
  totalUsers: number;
  totalLoans: number;
  pendingLoans: number;
  sanctionedLoans: number;
  disbursedLoans: number;
  closedLoans: number;
  totalLoanAmount: number;
}
