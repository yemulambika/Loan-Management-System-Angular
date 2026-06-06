import { AsyncPipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Loan } from "../../core/models";
import { LoanApiService } from "../../core/services/loan-api.service";
import { LoanTableComponent } from "../../shared/loan-table.component";

@Component({
  selector: "app-sales-dashboard",
  standalone: true,
  imports: [AsyncPipe, LoanTableComponent],
  template: `
    <section class="space-y-5">
      <div><p class="text-sm font-bold uppercase tracking-[0.18em] text-sky">Sales</p><h1 class="mt-2 text-3xl font-black text-ink">Lead tracking</h1></div>
      <div class="grid gap-4 md:grid-cols-3">
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Registered leads</p><strong class="text-3xl">{{ (loans$ | async)?.length || 0 }}</strong></article>
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Incomplete applications</p><strong class="text-3xl">{{ incompleteCount }}</strong></article>
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Follow-ups</p><strong class="text-3xl">{{ followUps }}</strong></article>
      </div>
      <app-loan-table [loans]="(loans$ | async) || []" />
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SalesDashboardComponent {
  private readonly loanApi = inject(LoanApiService);
  readonly loans$ = new BehaviorSubject<Loan[]>([]);
  incompleteCount = 0;
  followUps = 0;

  constructor() {
    this.loanApi.getLeads().subscribe((loans) => {
      this.loans$.next(loans);
      this.incompleteCount = loans.filter((loan) => !loan.documents?.length).length;
      this.followUps = loans.filter((loan) => ["APPLIED", "PENDING", "REJECTED"].includes(loan.status)).length;
    });
  }
}
