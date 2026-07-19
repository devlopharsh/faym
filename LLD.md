# Low Level Design

## Overview

The system manages affiliate sales and user payouts.

Every sale begins in **Pending** state.

Pending sales receive a one-time advance payout of 10%.

After reconciliation, the remaining payout or adjustment is calculated depending on the sale status.

---

# Entities

## User

Attributes

- id
- username
- withdrawableBalance
- lastWithdrawalAt

---

## Sale

Attributes

- id
- user
- brand
- earning
- status
- advancePaid
- advanceAmount

---

## Payout

Attributes

- id
- user
- sale
- amount
- type
- status

Types

- Advance
- Final
- Adjustment

---

## Withdrawal

Attributes

- id
- user
- amount
- status

Status

- Pending
- Success
- Failed
- Cancelled
- Rejected

---

# Workflow

```
                Create Sale
                     │
                     ▼
              Status = Pending
                     │
                     ▼
        Advance Payout Service
                     │
                     ▼
         Advance Paid (10%)
                     │
                     ▼
          Admin Reconciliation
             │              │
             │              │
      Approved          Rejected
             │              │
             ▼              ▼
      Final Payout     Adjustment
             │              │
             └──────┬───────┘
                    ▼
          Withdrawable Balance
                    │
                    ▼
              User Withdrawal
                    │
                    ▼
          Success / Failed
                    │
                    ▼
        Refund if Failed/Rejected
```

---

# Layered Architecture

```
Routes

↓

Controllers

↓

Services

↓

Models

↓

MongoDB
```

---

# Services

## AdvancePayoutService

- Finds pending sales
- Calculates 10% advance
- Creates payout
- Updates user balance
- Marks advancePaid=true

---

## ReconciliationService

- Validates sale
- Approves or rejects sale
- Creates Final or Adjustment payout
- Updates user balance

---

## WithdrawalService

- Checks available balance
- Validates 24-hour rule
- Creates withdrawal
- Handles refund on failed withdrawal

---

# Edge Cases

- Duplicate advance payout prevented
- Duplicate reconciliation prevented
- Insufficient balance check
- User not found
- Sale not found
- Invalid reconciliation status
- Failed withdrawal refund
- One withdrawal per 24 hours

---

# Design Decisions

- MVC architecture
- Business logic separated into Services
- MongoDB used for flexible schema
- Mongoose references used for relationships
- Enums used for status consistency