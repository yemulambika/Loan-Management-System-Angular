import { AsyncPipe, NgIf } from "@angular/common";
import { Directive, Input } from "@angular/core";
import { Store } from "@ngrx/store";
import { map } from "rxjs";
import { UserRole } from "../models";
import { selectUserRole } from "../../store/auth/auth.selectors";

@Directive({
  selector: "[appHasRole]",
  standalone: true,
  hostDirectives: [],
  host: {
    "[class.hidden]": "hidden"
  }
})
export class HasRoleDirective {
  hidden = true;

  constructor(private readonly store: Store) {}

  @Input() set appHasRole(roles: UserRole[]) {
    this.store.select(selectUserRole).pipe(
      map((role) => !!role && (role === "admin" || roles.includes(role)))
    ).subscribe((visible) => {
      this.hidden = !visible;
    });
  }
}
