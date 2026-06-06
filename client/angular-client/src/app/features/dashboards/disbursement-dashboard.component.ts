import { AsyncPipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Loan } from "../../core/models";
import { LoanApiService } from "../../core/services/loan-api.service";
import { LoanTableComponent } from "../../shared/loan-table.component";

@Component({
  selector: "app-disbursement-dashboard",
  standalone: true,
  imports: [AsyncPipe, LoanTableComponent],
  template: `
    <section class="space-y-5">
      <div><p class="text-sm font-bold uppercase tracking-[0.18em] text-mint">Disbursement</p><h1 class="mt-2 text-3xl font-black text-ink">Sanctioned loans</h1></div>
      <app-loan-table [loans]="(loans$ | async) || []" [actions]="['Disburse']" (actionClick)="disburse($event.loan)" />
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DisbursementDashboardComponent {
  private readonly loanApi = inject(LoanApiService);
  readonly loans$ = new BehaviorSubject<Loan[]>([]);

  constructor() {
    this.refresh();
  }

  disburse(loan: Loan): void {
    this.loanApi.updateStatus(loan._id, "DISBURSED").subscribe(() => this.refresh());
  }

  private refresh(): void {
    this.loanApi.getSanctionedLoans().subscribe((loans) => this.loans$.next(loans));
  }
}
