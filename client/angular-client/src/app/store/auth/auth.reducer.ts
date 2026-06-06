import { createReducer, on } from "@ngrx/store";
import { AuthSession } from "../../core/models";
import { AuthActions } from "./auth.actions";

export interface AuthState {
  session: AuthSession | null;
  loading: boolean;
  error: string | null;
  message: string | null;
}

const savedToken = localStorage.getItem("pfm_token");
const savedRole = localStorage.getItem("pfm_role") as AuthSession["role"] | null;

export const initialAuthState: AuthState = {
  session: savedToken && savedRole ? { token: savedToken, role: savedRole } : null,
  loading: false,
  error: null,
  message: null
};

export const authReducer = createReducer(
  initialAuthState,
  on(AuthActions.login, (state) => ({ ...state, loading: true, error: null, message: null })),
  on(AuthActions.loginSuccess, (state, { session }) => ({ ...state, session, loading: false })),
  on(AuthActions.loginFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(AuthActions.register, (state) => ({ ...state, loading: true, error: null, message: null })),
  on(AuthActions.registerSuccess, (state, { user }) => ({
    ...state,
    loading: false,
    message: `${user.name} registered successfully. Please sign in.`
  })),
  on(AuthActions.registerFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(AuthActions.clearMessage, (state) => ({ ...state, error: null, message: null })),
  on(AuthActions.logout, () => ({ session: null, loading: false, error: null, message: null }))
);
