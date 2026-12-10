# risk-gate example: Acme Shop API

This repository is a reference for [risk-gate](https://github.com/tadeodonegana/risk-gate). It looks like a real service: the orders API of a fictional online store, with authentication, payments, database migrations and infrastructure. risk-gate decides how many human approvals each pull request needs.

## How risk-gate is set up here

| What | Where |
|---|---|
| The workflow | [`.github/workflows/risk-gate.yml`](.github/workflows/risk-gate.yml) |
| The tiers and the rules | [`.github/risk-gate.yml`](.github/risk-gate.yml) |
| The Jev API key | The repository secret `OPENROUTER_API_KEY` |
| The gate | A branch ruleset on `main` that requires the `risk-gate` and `test` checks, with 0 required approvals |

## Tiers

| Tier | Approvals | Used for |
|---|---|---|
| `low` | 0 | Docs, tests, comments or copy |
| `medium` | 1 | A normal feature or bug fix inside one module |
| `high` | 2 | Shared code, a public API, the data model or payments |
| `critical` | 2 | Authentication, permissions, secrets, infrastructure or database migrations |

## Rules

| Paths | Minimum tier |
|---|---|
| `db/migrations/**` | `high` |
| `src/auth/**` | `critical` |
| `src/payments/**` | `high` |
| `infra/**` | `critical` |
| 600 or more changed lines | `high` |
| `.github/workflows/**` and `.github/risk-gate.yml` (built in) | `critical` |

## The service

```sh
npm start   # http://localhost:3000
npm test
```

Learn more in the [risk-gate docs](https://risk-gate.readthedocs.io/).
