import { AsyncPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { BehaviorSubject } from "rxjs";
import { Loan } from "../../core/models";
import { LoanApiService } from "../../core/services/loan-api.service";
import { LoanTableComponent } from "../../shared/loan-table.component";

@Component({
  selector: "app-sanction-dashboard",
  standalone: true,
  imports: [AsyncPipe, NgIf, ReactiveFormsModule, LoanTableComponent],
  template: `
    <section class="space-y-5">
      <div><p class="text-sm font-bold uppercase tracking-[0.18em] text-gold">Sanction</p><h1 class="mt-2 text-3xl font-black text-ink">Applied loans</h1></div>
      <app-loan-table [loans]="(loans$ | async) || []" [actions]="['Approve', 'Reject']" (actionClick)="handle($event)" />
      <form class="rounded-lg border border-slate-200 bg-white p-5" *ngIf="selectedLoan$ | async as loan" [formGroup]="form" (ngSubmit)="confirmReject(loan)">
        <h2 class="text-lg font-bold text-ink">Reject {{ loan.fullName }}</h2>
        <label class="mt-4 block text-sm font-semibold text-slate-700">Rejection Reason<input class="form-field mt-2" formControlName="reason"></label>
        <button class="btn-primary mt-4" type="submit" [disabled]="form.invalid">Confirm rejection</button>
      </form>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SanctionDashboardComponent {
  private readonly loanApi = inject(LoanApiService);
  private readonly fb = inject(FormBuilder);
  readonly loans$ = new BehaviorSubject<Loan[]>([]);
  readonly selectedLoan$ = new BehaviorSubject<Loan | null>(null);
  readonly form = this.fb.nonNullable.group({ reason: ["", Validators.required] });

  constructor() {
    this.refresh();
  }

  handle(event: { action: string; loan: Loan }): void {
    if (event.action === "Approve") {
      this.loanApi.updateStatus(event.loan._id, "SANCTIONED").subscribe(() => this.refresh());
      return;
    }
    this.selectedLoan$.next(event.loan);
  }

  confirmReject(loan: Loan): void {
    this.loanApi.updateStatus(loan._id, "REJECTED", this.form.controls.reason.value).subscribe(() => {
      this.selectedLoan$.next(null);
      this.form.reset();
      this.refresh();
    });
  }

  private refresh(): void {
    this.loanApi.getAppliedLoans().subscribe((loans) => this.loans$.next(loans));
  }
}
