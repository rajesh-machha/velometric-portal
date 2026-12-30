# Spec 002: Invoice & Retainer Tracker

## Problem Statement
Clients and account leads need transparent visibility into monthly retainer hours consumed, remaining balance, and invoice payment statuses directly inside the delivery portal.

## Acceptance Criteria
1. Displays a **Retainer Balance Summary** showing total monthly allocation, hours consumed, remaining hours, and a visual utilization bar.
2. Renders an **Invoice History** table with Invoice ID, Billing Period, Amount, Due Date, and Status (`Paid`, `Pending`, `Overdue`).
3. Provides client-side status filter pills (`All`, `Paid`, `Pending`, `Overdue`) that update the visible invoice rows immediately.
4. Formats all currency values consistently in USD (`$`) with `tabular-nums`.

## Non-Goals
- No payment gateway integration (Stripe/Razorpay) in this phase.
- No PDF invoice generation/download endpoint yet.
