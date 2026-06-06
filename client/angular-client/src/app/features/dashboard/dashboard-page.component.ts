import { AsyncPipe, CurrencyPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, OnInit } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Store } from "@ngrx/store";
import { BehaviorSubject, filter, switchMap, take } from "rxjs";
import { DashboardActions } from "../../store/dashboard/dashboard.actions";
import { selectDashboardError, selectDashboardLoading, selectDashboardStats } from "../../store/dashboard/dashboard.selectors";
import { selectUserRole } from "../../store/auth/auth.selectors";
import { LoanApiService } from "../../core/services/loan-api.service";
import { StatusPillComponent } from "../../shared/status-pill.component";
import { Loan } from "../../core/models";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  imports: [AsyncPipe, CurrencyPipe, NgIf, RouterLink, StatusPillComponent],
  templateUrl: "./dashboard-page.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly loanApi = inject(LoanApiService);

  readonly stats$ = this.store.select(selectDashboardStats);
  readonly loading$ = this.store.select(selectDashboardLoading);
  readonly error$ = this.store.select(selectDashboardError);
  readonly role$ = this.store.select(selectUserRole);
  readonly currentLoan$ = new BehaviorSubject<Loan | null>(null);

  ngOnInit(): void {
    this.store.dispatch(DashboardActions.loadStats());

    this.role$
      .pipe(
        take(1),
        filter((role): role is "borrower" => role === "borrower"),
        switchMap(() => this.loanApi.getMyLoan())
      )
      .subscribe((loan) => this.currentLoan$.next(loan));
  }
}
