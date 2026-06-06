import { AsyncPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { Store } from "@ngrx/store";
import { AuthActions } from "../../store/auth/auth.actions";
import { selectAuthError, selectAuthLoading, selectAuthMessage } from "../../store/auth/auth.selectors";

@Component({
  selector: "app-login-page",
  standalone: true,
  imports: [AsyncPipe, NgIf, ReactiveFormsModule, RouterLink],
  templateUrl: "./login-page.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  readonly loading$ = this.store.select(selectAuthLoading);
  readonly error$ = this.store.select(selectAuthError);
  readonly message$ = this.store.select(selectAuthMessage);
  readonly form = this.fb.nonNullable.group({
    email: ["borrower@gmail.com", [Validators.required, Validators.email]],
    password: ["Password@123", [Validators.required, Validators.minLength(5)]]
  });

  login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.store.dispatch(AuthActions.login({ credentials: this.form.getRawValue() }));
  }
}
