import { Routes } from "@angular/router";
import { authGuard } from "./core/guards/auth.guard";
import { guestGuard } from "./core/guards/guest.guard";

export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "dashboard"
  },
  {
    path: "login",
    canActivate: [guestGuard],
    loadComponent: () => import("./features/auth/login-page.component").then((m) => m.LoginPageComponent)
  },
  {
    path: "password-reset",
    canActivate: [guestGuard],
    loadComponent: () => import("./features/auth/password-reset-page.component").then((m) => m.PasswordResetPageComponent)
  },
  {
    path: "register",
    canActivate: [guestGuard],
    loadComponent: () => import("./features/auth/register-page.component").then((m) => m.RegisterPageComponent)
  },
  {
    path: "borrower/application",
    canActivate: [authGuard],
    data: { roles: ["borrower"] },
    loadComponent: () => import("./features/borrower/borrower-application-page.component").then((m) => m.BorrowerApplicationPageComponent)
  },
  {
    path: "dashboard",
    canActivate: [authGuard],
    loadComponent: () => import("./features/dashboard/dashboard-page.component").then((m) => m.DashboardPageComponent)
  },
  {
    path: "dashboard/sales",
    canActivate: [authGuard],
    data: { roles: ["sales"] },
    loadComponent: () => import("./features/dashboards/sales-dashboard.component").then((m) => m.SalesDashboardComponent)
  },
  {
    path: "dashboard/sanction",
    canActivate: [authGuard],
    data: { roles: ["sanction"] },
    loadComponent: () => import("./features/dashboards/sanction-dashboard.component").then((m) => m.SanctionDashboardComponent)
  },
  {
    path: "dashboard/disbursement",
    canActivate: [authGuard],
    data: { roles: ["disbursement"] },
    loadComponent: () => import("./features/dashboards/disbursement-dashboard.component").then((m) => m.DisbursementDashboardComponent)
  },
  {
    path: "dashboard/collection",
    canActivate: [authGuard],
    data: { roles: ["collection"] },
    loadComponent: () => import("./features/dashboards/collection-dashboard.component").then((m) => m.CollectionDashboardComponent)
  },
  {
    path: "dashboard/admin",
    canActivate: [authGuard],
    data: { roles: ["admin"] },
    loadComponent: () => import("./features/dashboards/admin-dashboard.component").then((m) => m.AdminDashboardComponent)
  },
  {
    path: "**",
    redirectTo: "dashboard"
  }
];
