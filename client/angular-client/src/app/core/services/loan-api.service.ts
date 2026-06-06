import { HttpClient, HttpEvent } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, Observable, of } from "rxjs";
import { environment } from "../../../environments/environment";
import { Loan, LoanApplicationRequest, LoanStatus, Payment, PaymentRequest, PersonalDetailsRequest } from "../models";

const mockLoans: Loan[] = [
  {
    _id: "mock-1",
    fullName: "Aarav Sharma",
    pan: "ABCDE1234F",
    dob: "1994-08-12",
    monthlySalary: 72000,
    employmentMode: "Salaried",
    amount: 250000,
    tenure: 120,
    interestRate: 12,
    interest: 9863,
    totalRepayment: 259863,
    paidAmount: 40000,
    status: "APPLIED"
  },
  {
    _id: "mock-2",
    fullName: "Meera Patel",
    pan: "PQRSX6789Z",
    dob: "1988-02-20",
    monthlySalary: 98000,
    employmentMode: "Self Employed",
    amount: 400000,
    tenure: 180,
    interestRate: 12,
    interest: 23671,
    totalRepayment: 423671,
    paidAmount: 160000,
    status: "DISBURSED"
  }
];

@Injectable({ providedIn: "root" })
export class LoanApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  submitPersonalDetails(payload: PersonalDetailsRequest): Observable<Loan> {
    return this.http.post<Loan>(`${this.baseUrl}/loan/personal-details`, payload);
  }

  uploadDocuments(formData: FormData): Observable<HttpEvent<Loan>> {
    return this.http.post<Loan>(`${this.baseUrl}/loan/upload-documents`, formData, {
      observe: "events",
      reportProgress: true
    });
  }

  applyLoan(payload: LoanApplicationRequest): Observable<Loan> {
    return this.http.post<Loan>(`${this.baseUrl}/loan/apply`, payload);
  }

  getMyLoan(): Observable<Loan | null> {
    return this.http.get<Loan | null>(`${this.baseUrl}/loan/my-loan`).pipe(catchError(() => of(mockLoans[0])));
  }

  getLeads(): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${this.baseUrl}/loan/followups`).pipe(catchError(() => of(mockLoans)));
  }

  getAppliedLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${this.baseUrl}/loan/pending`).pipe(catchError(() => of(mockLoans.filter((loan) => loan.status === "APPLIED" || loan.status === "PENDING"))));
  }

  getSanctionedLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${this.baseUrl}/loan/sanctioned`).pipe(catchError(() => of(mockLoans.filter((loan) => loan.status === "SANCTIONED"))));
  }

  getDisbursedLoans(): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${this.baseUrl}/loan/disbursed`).pipe(catchError(() => of(mockLoans.filter((loan) => loan.status === "DISBURSED"))));
  }

  updateStatus(id: string, status: LoanStatus, rejectionReason?: string): Observable<Loan> {
    return this.http.put<Loan>(`${this.baseUrl}/loan/${id}/status`, { status, rejectionReason }).pipe(
      catchError(() => of({ ...mockLoans[0], _id: id, status, rejectionReason }))
    );
  }

  addPayment(payload: PaymentRequest): Observable<Payment> {
    return this.http.post<Payment>(`${this.baseUrl}/payment/add`, payload);
  }

  getPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.baseUrl}/payment/all`).pipe(catchError(() => of([])));
  }
}
