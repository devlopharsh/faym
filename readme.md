# User Payout Management System

A backend system that manages affiliate user payouts based on sales lifecycle. The project handles advance payouts, final reconciliation, withdrawal management, and failed payout recovery while following a clean MVC architecture.

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript (ES Modules)

---

# Project Structure

```
src/
│
├── config/
│
├── constants/
│
├── controllers/
│
├── models/
│
├── routes/
│
├── services/
│
├── utils/
│
├── app.js
└── server.js
```

---

# Features

## User Management

- Create new users
- Maintain withdrawable balance
- Track last withdrawal timestamp

---

## Sales Management

- Create affiliate sales
- Every sale starts with **Pending** status

---

## Advance Payout

- Pending sales receive a one-time advance payout equal to **10%** of sale earnings.
- Duplicate advance payouts are prevented using the `advancePaid` flag.

---

## Sale Reconciliation

Admin can reconcile a sale as:

### Approved

Remaining payout is credited.

Example

Sale Earnings = ₹100

Advance Paid = ₹10

Final Payout = ₹90

---

### Rejected

Advance already paid is adjusted from the user's balance.

Example

Sale Earnings = ₹100

Advance Paid = ₹10

Adjustment = -₹10

---

## Withdrawal

- User can withdraw available balance.
- Only one withdrawal is allowed every 24 hours.

---

## Failed Withdrawal Recovery

If withdrawal status becomes

- Failed
- Cancelled
- Rejected

the withdrawn amount is automatically credited back to the user's withdrawable balance.

---

# API Endpoints

## User

POST /api/users

---

## Sales

POST /api/sales

PATCH /api/sales/:id/reconcile

---

## Payouts

POST /api/payouts/advance

---

## Withdrawals

POST /api/withdrawals

PATCH /api/withdrawals/:id/status

---

# Database Collections

- Users
- Sales
- Payouts
- Withdrawals

---

# Business Rules

✔ Every Pending Sale is eligible for one Advance Payout.

✔ Advance payout is processed only once.

✔ Approved sales generate remaining payout.

✔ Rejected sales generate negative adjustment.

✔ Failed withdrawals are refunded.

✔ Only one withdrawal is allowed every 24 hours.

---

# Installation

Clone repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create .env

```
PORT=5000
MONGO_URI=<your-mongodb-uri>
```

Run

```bash
npm run dev
```

---

# Future Improvements

This project focuses on implementing the assignment requirements. In a production environment, the following improvements can be added:

- JWT Authentication & Authorization
- Role-based Access Control (Admin/User)
- MongoDB Transactions for atomic payout processing
- Input Validation using Joi or Zod
- Centralized Error Handling Middleware
- Request Logging (Winston/Morgan)
- API Documentation using Swagger/OpenAPI
- Unit & Integration Testing using Jest
- Docker Support
- CI/CD Pipeline using GitHub Actions
- Redis for caching frequently accessed data
- Queue-based payout processing using BullMQ/RabbitMQ
- Notification Service (Email/SMS)
- Admin Dashboard
- Pagination & Filtering APIs
- Audit Logs for payout history

---

# Author

Harsh Kumar