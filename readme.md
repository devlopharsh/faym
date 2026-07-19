# User Payout Management System

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## Features

- Create User
- Create Sale
- Advance Payout (10%)
- Sale Reconciliation
- Withdrawal
- Failed Withdrawal Recovery
- 24-hour Withdrawal Restriction

## APIs

- `POST` /api/users
- `POST` /api/sales
- `POST` /api/payouts/advance
- `PATCH` /api/sales/:id/reconcile
- `POST` /api/withdrawals
- `PATCH` /api/withdrawals/:id/status

## Run

```bash
npm install
npm run dev
```