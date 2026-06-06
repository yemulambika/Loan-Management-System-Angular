import { createReducer, on } from "@ngrx/store";
import { DashboardStats } from "../../core/models";
import { DashboardActions } from "./dashboard.actions";

export interface DashboardState {
  stats: DashboardStats | null;
  loading: boolean;
  error: string | null;
}

export const initialDashboardState: DashboardState = {
  stats: null,
  loading: false,
  error: null
};

export const dashboardReducer = createReducer(
  initialDashboardState,
  on(DashboardActions.loadStats, (state) => ({ ...state, loading: true, error: null })),
  on(DashboardActions.loadStatsSuccess, (state, { stats }) => ({ ...state, stats, loading: false })),
  on(DashboardActions.loadStatsFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
