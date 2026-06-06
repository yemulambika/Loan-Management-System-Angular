import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { AuthSession, LoginRequest, RegisterRequest, RegisterResponse } from "../../core/models";

export const AuthActions = createActionGroup({
  source: "Auth",
  events: {
    Login: props<{ credentials: LoginRequest }>(),
    "Login Success": props<{ session: AuthSession }>(),
    "Login Failure": props<{ error: string }>(),
    Register: props<{ payload: RegisterRequest }>(),
    "Register Success": props<{ user: RegisterResponse }>(),
    "Register Failure": props<{ error: string }>(),
    "Clear Message": emptyProps(),
    Logout: emptyProps()
  }
});
