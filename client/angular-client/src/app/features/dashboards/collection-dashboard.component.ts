import { AsyncPipe, CurrencyPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { BehaviorSubject } from "rxjs";
import { Loan } from "../../core/models";
import { LoanApiService } from "../../core/services/loan-api.service";
import { LoanTableComponent } from "../../shared/loan-table.component";

@Component({
  selector: "app-collection-dashboard",
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgIf, ReactiveFormsModule, LoanTableComponent],
  template: `
    <section class="space-y-5">
      <div><p class="text-sm font-bold uppercase tracking-[0.18em] text-coral">Collection</p><h1 class="mt-2 text-3xl font-black text-ink">Active loans</h1></div>
      <app-loan-table [loans]="(loans$ | async) || []" [actions]="['Record Payment']" (actionClick)="select($event.loan)" />
      <form class="rounded-lg border border-slate-200 bg-white p-5" *ngIf="selectedLoan$ | async as loan" [formGroup]="form" (ngSubmit)="recordPayment(loan)">
        <h2 class="text-lg font-bold text-ink">Record payment for {{ loan.fullName }}</h2>
        <p class="mt-2 text-sm text-slate-500">Outstanding: <strong>{{ outstanding(loan) | currency:"INR":"symbol":"1.0-0" }}</strong></p>
        <div class="mt-4 grid gap-4 md:grid-cols-3">
          <label class="text-sm font-semibold text-slate-700">UTR Number<input class="form-field mt-2" formControlName="utrNumber"></label>
          <label class="text-sm font-semibold text-slate-700">Amount<input class="form-field mt-2" type="number" formControlName="amount"></label>
          <label class="text-sm font-semibold text-slate-700">Date<input class="form-field mt-2" type="date" formControlName="date"></label>
        </div>
        <p class="mt-3 text-sm font-semibold text-coral" *ngIf="error$ | async as error">{{ error }}</p>
        <button class="btn-primary mt-4" type="submit" [disabled]="form.invalid">Save payment</button>
      </form>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CollectionDashboardComponent {
  private readonly loanApi = inject(LoanApiService);
  private readonly fb = inject(FormBuilder);
  readonly loans$ = new BehaviorSubject<Loan[]>([]);
  readonly selectedLoan$ = new BehaviorSubject<Loan | null>(null);
  readonly error$ = new BehaviorSubject<string | null>(null);
  readonly form = this.fb.nonNullable.group({
    utrNumber: ["", Validators.required],
    amount: [0, [Validators.required, Validators.min(1)]],
    date: [new Date().toISOString().slice(0, 10), Validators.required]
  });

  constructor() {
    this.refresh();
  }

  select(loan: Loan): void {
    this.selectedLoan$.next(loan);
    this.error$.next(null);
  }

  recordPayment(loan: Loan): void {
    const amount = this.form.controls.amount.value;
    if (amount > this.outstanding(loan)) {
      this.error$.next("Amount cannot exceed outstanding balance.");
      return;
    }

    this.loanApi.addPayment({ loanId: loan._id, ...this.form.getRawValue() }).subscribe({
      next: () => {
        this.form.reset({ utrNumber: "", amount: 0, date: new Date().toISOString().slice(0, 10) });
        this.selectedLoan$.next(null);
        this.refresh();
      },
      error: (error: { error?: { message?: string } }) => this.error$.next(error.error?.message ?? "Payment failed. UTR must be unique.")
    });
  }

  outstanding(loan: Loan): number {
    return Math.max((loan.totalRepayment ?? 0) - (loan.paidAmount ?? 0), 0);
  }

  private refresh(): void {
    this.loanApi.getDisbursedLoans().subscribe((loans) => this.loans$.next(loans));
  }
}
