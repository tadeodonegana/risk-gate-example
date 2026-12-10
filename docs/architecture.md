# Architecture

The orders API is a small Node.js service. It stores orders in Postgres (`infra/main.tf`), checks sessions in `src/auth/`, and sends charges to the payment provider in `src/payments/`.
