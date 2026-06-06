import { inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, of, switchMap, tap } from "rxjs";
import { AuthService } from "../../core/services/auth.service";
import { AuthActions } from "./auth.actions";

@Injectable()
export class AuthEffects {
  private readonly actions$ = inject(Actions);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      switchMap(({ credentials }) =>
        this.authService.login(credentials).pipe(
          map((session) => AuthActions.loginSuccess({ session })),
          catchError((error: { error?: { message?: string } }) =>
            of(AuthActions.loginFailure({ error: error.error?.message ?? "Unable to login" }))
          )
        )
      )
    )
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      switchMap(({ payload }) =>
        this.authService.register(payload).pipe(
          map((user) => AuthActions.registerSuccess({ user })),
          catchError((error: { error?: { message?: string } }) =>
            of(AuthActions.registerFailure({ error: error.error?.message ?? "Unable to create account" }))
          )
        )
      )
    )
  );

  registrationComplete$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.registerSuccess),
        tap(() => void this.router.navigate(["/login"]))
      ),
    { dispatch: false }
  );

  persistSession$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(({ session }) => {
          localStorage.setItem("pfm_token", session.token);
          localStorage.setItem("pfm_role", session.role);
          const target = session.role === "borrower" ? "/borrower/application" : `/dashboard/${session.role}`;
          void this.router.navigate([target]);
        })
      ),
    { dispatch: false }
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          localStorage.removeItem("pfm_token");
          localStorage.removeItem("pfm_role");
          void this.router.navigate(["/login"]);
        })
      ),
    { dispatch: false }
  );
}
