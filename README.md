# Loan Management System

Full-stack Loan Management System built with Angular 20, TypeScript, RxJS, NgRx, Angular Material, Tailwind CSS, Express, MongoDB, JWT auth, and REST APIs.

## Features

- Borrower registration/login
- Server-side BRE eligibility checks
- Salary slip upload
- Loan amount and tenure configuration with simple interest calculation
- Sales, Sanction, Disbursement, Collection, and Admin dashboards
- Role-based access control on frontend and backend
- Payment recording with unique UTR validation
- Auto-close loan when repayment is complete
- Borrower loan application journey with BRE validation
- Salary slip upload, loan configuration, and live repayment calculation
- Sales, Sanction, Disbursement, Collection, and Admin dashboards
- Dashboard analytics
- Lazy-loaded Angular routes with route guards
- Responsive Tailwind CSS layouts

## Setup

### Backend

```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

Update `server/.env` with your MongoDB URL and JWT secret.

### Frontend

```bash
cd client/angular-client
npm install
npm start
```

Open `http://localhost:4200`. The Angular app expects the backend API at `https://loan-management-system-angular-1.onrender.com/api`.

You can also run the Angular frontend from the repository root:

```bash
npm run install:client
npm start
```

## Seeded Login Credentials

All seeded users use password:

```text
Password@123
```

| Role | Email |
| --- | --- |
| Admin | admin@gmail.com |
| Sales | sales@gmail.com |
| Sanction | sanction@gmail.com |
| Disbursement | disbursement@gmail.com |
| Collection | collection@gmail.com |
| Borrower | borrower@gmail.com |

## Test Flow

1. Login/register as borrower.
2. Complete personal details and pass BRE.
3. Upload salary slip.
4. Select loan amount and tenure, then apply.
5. Login as Sanction and approve the pending loan.
6. Login as Disbursement and mark the sanctioned loan as disbursed.
7. Login as Collection and add payment using a unique UTR.
8. Once paid amount reaches total repayment, the loan status becomes `CLOSED`.

## Useful Commands

```bash
cd client/angular-client
npm run build
```

Or from the repository root:

```bash
npm run build
```

```bash
cd server
npx tsc --noEmit
```
