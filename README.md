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

## Example pull requests

Each pull request shows one case. Open the `risk-gate` check and click **Details** to see why it got its tier.

| Pull request | What it changes | Result |
|---|---|---|
| [#1](../../pull/1) | Docs only | `low`, 0 approvals: merged |
| [#2](../../pull/2) | A feature in one module | `medium`, needs 1 approval |
| [#3](../../pull/3) | A database migration | the rule sets `high`, Jev raises it to `critical`: needs 2 approvals |
| [#4](../../pull/4) | Authentication code | `critical` from the rule: needs 2 approvals |
| [#5](../../pull/5) | The risk-gate config itself | `critical` from the built-in rule: needs 2 approvals |
| [#6](../../pull/6) | Docs, opened by a coding agent (`github-actions[bot]`) | `low`, but an agent PR needs 1 human approval: approved |

## The service

```sh
npm start   # http://localhost:3000
npm test
```

Learn more in the [risk-gate docs](https://risk-gate.readthedocs.io/).
