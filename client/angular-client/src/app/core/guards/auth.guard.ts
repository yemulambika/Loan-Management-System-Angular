import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { map, take } from "rxjs";
import { UserRole } from "../models";
import { selectAuthState } from "../../store/auth/auth.selectors";

export const authGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const store = inject(Store);
  const allowedRoles = route.data["roles"] as UserRole[] | undefined;

  return store.select(selectAuthState).pipe(
    take(1),
    map((state) => {
      const role = state.session?.role;
      if (!role) {
        return router.createUrlTree(["/login"]);
      }

      if (!allowedRoles?.length || role === "admin" || allowedRoles.includes(role)) {
        return true;
      }

      return router.createUrlTree([role === "borrower" ? "/borrower/application" : `/dashboard/${role}`]);
    })
  );
};
