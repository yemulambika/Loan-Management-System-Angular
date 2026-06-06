import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { DashboardStats } from "../../core/models";

export const DashboardActions = createActionGroup({
  source: "Dashboard",
  events: {
    "Load Stats": emptyProps(),
    "Load Stats Success": props<{ stats: DashboardStats }>(),
    "Load Stats Failure": props<{ error: string }>()
  }
});
