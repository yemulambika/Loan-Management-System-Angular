import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, of, switchMap } from "rxjs";
import { DashboardService } from "../../core/services/dashboard.service";
import { DashboardActions } from "./dashboard.actions";

@Injectable()
export class DashboardEffects {
  private readonly actions$ = inject(Actions);
  private readonly dashboardService = inject(DashboardService);

  loadStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DashboardActions.loadStats),
      switchMap(() =>
        this.dashboardService.getStats().pipe(
          map((stats) => DashboardActions.loadStatsSuccess({ stats })),
          catchError(() => of(DashboardActions.loadStatsFailure({ error: "Unable to load dashboard stats" })))
        )
      )
    )
  );
}
