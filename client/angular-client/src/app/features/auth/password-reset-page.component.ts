import { NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-password-reset-page",
  standalone: true,
  imports: [NgIf, ReactiveFormsModule, RouterLink],
  template: `
    <section class="mx-auto grid min-h-[calc(100vh-96px)] max-w-xl items-center">
      <form class="rounded-lg border border-slate-200 bg-white p-6 shadow-soft" [formGroup]="form" (ngSubmit)="submit()">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-sky">Password Reset</p>
        <h1 class="mt-2 text-3xl font-black text-ink">Recover access</h1>
        <p class="mt-2 text-sm text-slate-500">Enter your registered email to request a password reset link.</p>

        <label class="mt-6 block text-sm font-semibold text-slate-700">
          Email
          <input class="form-field mt-2" type="email" formControlName="email">
        </label>

        <p class="mt-4 rounded-lg bg-mint/10 px-3 py-2 text-sm font-semibold text-mint" *ngIf="submitted">
          If the account exists, a reset link will be sent.
        </p>

        <button class="btn-primary mt-6 w-full" type="submit" [disabled]="form.invalid">Send reset link</button>
        <a routerLink="/login" class="mt-4 block text-center text-sm font-bold text-sky">Back to sign in</a>
      </form>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PasswordResetPageComponent {
  private readonly fb = inject(FormBuilder);
  submitted = false;
  readonly form = this.fb.nonNullable.group({
    email: ["", [Validators.required, Validators.email]]
  });

  submit(): void {
    this.submitted = true;
  }
}
