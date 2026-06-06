import { AsyncPipe, NgIf } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { Store } from "@ngrx/store";
import { AuthActions } from "./store/auth/auth.actions";
import { selectIsAuthenticated, selectUserRole } from "./store/auth/auth.selectors";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [AsyncPipe, NgIf, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: "./app.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly store = inject(Store);
  readonly isAuthenticated$ = this.store.select(selectIsAuthenticated);
  readonly role$ = this.store.select(selectUserRole);

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
