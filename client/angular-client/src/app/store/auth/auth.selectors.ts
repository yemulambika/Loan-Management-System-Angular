import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AuthState } from "./auth.reducer";

export const selectAuthState = createFeatureSelector<AuthState>("auth");

export const selectIsAuthenticated = createSelector(selectAuthState, (state) => !!state.session?.token);
export const selectUserRole = createSelector(selectAuthState, (state) => state.session?.role ?? null);
export const selectAuthLoading = createSelector(selectAuthState, (state) => state.loading);
export const selectAuthError = createSelector(selectAuthState, (state) => state.error);
export const selectAuthMessage = createSelector(selectAuthState, (state) => state.message);
