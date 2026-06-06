import { AsyncPipe, CurrencyPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Store } from "@ngrx/store";
import { DashboardActions } from "../../store/dashboard/dashboard.actions";
import { selectDashboardStats } from "../../store/dashboard/dashboard.selectors";

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgIf, RouterLink],
  template: `
    <section class="space-y-5">
      <div><p class="text-sm font-bold uppercase tracking-[0.18em] text-ink">Admin</p><h1 class="mt-2 text-3xl font-black text-ink">Full access control center</h1></div>
      <div class="grid gap-4 md:grid-cols-4" *ngIf="stats$ | async as stats">
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Users</p><strong class="text-3xl">{{ stats.totalUsers }}</strong></article>
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Total Loans</p><strong class="text-3xl">{{ stats.totalLoans }}</strong></article>
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Closed</p><strong class="text-3xl">{{ stats.closedLoans }}</strong></article>
        <article class="rounded-lg border border-slate-200 bg-white p-5"><p class="text-sm text-slate-500">Portfolio</p><strong class="text-3xl">{{ stats.totalLoanAmount | currency:"INR":"symbol":"1.0-0" }}</strong></article>
      </div>
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <a class="btn-secondary" routerLink="/dashboard/sales">Sales</a>
        <a class="btn-secondary" routerLink="/dashboard/sanction">Sanction</a>
        <a class="btn-secondary" routerLink="/dashboard/disbursement">Disbursement</a>
        <a class="btn-secondary" routerLink="/dashboard/collection">Collection</a>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboardComponent implements OnInit {
  private readonly store = inject(Store);
  readonly stats$ = this.store.select(selectDashboardStats);

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.loadStats());
  }
}
