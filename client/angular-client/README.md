# Loan Management System Angular Client

Angular 20 client for the existing Express/TypeScript REST API.

## Included

- Angular 20 standalone components and lazy-loaded routes
- TypeScript strict mode
- RxJS-powered HTTP and NgRx effects
- NgRx centralized state for authentication and dashboard data
- Tailwind CSS responsive UI
- Angular Material sliders and progress indicators
- JWT authentication interceptor
- Role-based route guards for Admin, Sales, Sanction, Disbursement, Collection, and Borrower
- Borrower loan journey with BRE validation, document upload, loan configuration, and live repayment calculation
- Sales, Sanction, Disbursement, Collection, and Admin dashboards
- REST API and mock fallback integration

## Run

```bash
cd client/angular-client
npm install
npm start
```

The Angular app expects the backend at `https://loan-management-system-angular-1.onrender.com/api`.
