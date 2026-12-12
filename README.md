<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg">
  <img alt="RELAY · AgentWallet: Finance on autopilot — inside limits you signed." src="docs/brand/banner-light.svg" width="100%">
</picture>

**An AI treasury agent that can plan and pay, but only inside limits the owner signed and a smart contract enforces.** Built for the 2026 Shenzhen International FinTechathon, Topic F: Agent Wallet. You ask in plain language, the AI drafts, deterministic code checks every number, you sign once, and the contract checks it all again before money moves.

![Shenzhen FinTechathon: 2026 · Topic F](https://img.shields.io/badge/Shenzhen%20FinTechathon-2026%20·%20Topic%20F-0EA5E9) ![Ethereum: Sepolia](https://img.shields.io/badge/Ethereum-Sepolia-1F1214?logo=ethereum) ![Solidity: AgentWallet v2](https://img.shields.io/badge/Solidity-AgentWallet%20v2-1F1214?logo=solidity) ![tests: 390 passing](https://img.shields.io/badge/tests-390%20passing-067647) [![licence: MIT](https://img.shields.io/badge/licence-MIT-1F1214)](LICENSE)

|  |  |
| --- | --- |
| **Live evidence** | <https://agentwallet-judge.vercel.app/evidence> (no wallet needed) |
| **Live app** | <https://agentwallet-judge.vercel.app/> |
| **Contract** | [0x3C93…582F on Etherscan](https://sepolia.etherscan.io/address/0x3C9389E704331B8a12381F9ab5A68a7F3F59582F) |
| **Repository** | https://github.com/Turjo101365/agentwallet |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Evidence page: &quot;The AI plans. The owner authorizes. The contract enforces.&quot; with the public contract state">
</p>

**Contents:** [In 30 seconds](#in-30-seconds) · [How it works](#how-it-works) · [What's inside](#whats-inside) · [Screenshots](#screenshots) · [Tech stack](#tech-stack) · [Quick start](#quick-start) · [Project structure](#project-structure) · [Limitations](#limitations) · [Team](#team) · [Full documentation](docs/DOCUMENTATION.md)

## In 30 seconds

- **The problem.** An AI that only suggests payments is not useful; one holding a private key is not safe.
- **What we built.** RELAY: 17 typed agent tools, a 14-check deterministic risk engine, owner signatures (EIP-712) or bounded grants, and on-chain enforcement.
- **How we use AI.** The model reads, plans and drafts. It never decides amounts, never signs, and cannot loosen a limit.
- **Where it stands.** 12 real Sepolia transactions verified by 26/26 public checks, including 6 refused attacks. Read-only today; never used on mainnet or with real money.

## How it works

```mermaid
flowchart LR
  A["You ask<br/>plain language"] --> B["AI drafts<br/>17 typed tools"]
  B --> C["Code checks<br/>14 named rules"]
  C --> D["You sign<br/>EIP-712 or bounded grant"]
  D --> E["Contract enforces<br/>caps · allowlist · counters"]
  E --> F["Receipt verified<br/>indexer + audit chain"]
```

## What's inside

| For | What they get |
| --- | --- |
| Treasury owners | A plain-language assistant that drafts payments, a treasury plan (fits / defer), one-signature authorisation and on-chain limits |
| Judges and reviewers | A public evidence page with live contract state, on-chain receipts and an AI / risk analysis view — no wallet needed |
| Developers | A Solidity contract with 53 tests, a policy and risk engine, an audit log and an optional RL advisor (DQN / PPO) |

## Screenshots

Every page, one picture each. Captured from the live site in explore mode (demo wallet, Sepolia testnet, read-only).

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/entry.webp" alt="Entry: choose how to explore"><br><sub><b>Entry: choose how to explore</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/evidence.webp" alt="Public evidence"><br><sub><b>Public evidence</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/receipts.webp" alt="On-chain receipts"><br><sub><b>On-chain receipts</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/evidence-ai.webp" alt="AI &amp; risk analysis"><br><sub><b>AI &amp; risk analysis</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/guide.webp" alt="Judge guide"><br><sub><b>Judge guide</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/treasury.webp" alt="Treasury"><br><sub><b>Treasury</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/security.webp" alt="Security controls"><br><sub><b>Security controls</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/home.webp" alt="Home (explore mode)"><br><sub><b>Home (explore mode)</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/assistant.webp" alt="AI assistant"><br><sub><b>AI assistant</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/payments.webp" alt="Payments"><br><sub><b>Payments</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/automations.webp" alt="Automations"><br><sub><b>Automations</b></sub></td></tr>
</table>

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, React Router, ethers, Tailwind utilities, lucide-react |
| Backend | Node.js, Express, zod, helmet, rate limiting, SIWE sessions, LLM tool calling (OpenAI gpt-4.1-mini on the hosted demo) |
| Contract | Solidity 0.8.24, OpenZeppelin 5, Hardhat; Ethereum Sepolia testnet |
| Data | PostgreSQL (Neon) or embedded PGlite, migrations 001–006 |
| RL advisor | Python, FastAPI, Gymnasium (optional) |
| Hosting | Vercel (frontend), Render (API), Neon (database) |

## Quick start

Runs fully local on a Hardhat chain with PGlite: no API keys, testnet funds or Docker needed.

```bash
npm ci --prefix contracts && npm ci --prefix backend && npm ci --prefix frontend
cp backend/.env.example backend/.env

npm run chain          # terminal 1: local chain on 127.0.0.1:8545
npm run deploy:local   # terminal 2: deploy the contract …
npm run dev:backend    # … then the API on http://127.0.0.1:4000
npm run dev:frontend   # terminal 3: console on http://localhost:5173
```

Tests: `npm run test:contracts` (53 tests) and `npm test`.

## Project structure

```text
contracts/        AgentWallet.sol (v2), Hardhat config, deploy scripts, tests; legacy/ keeps v1
backend/src/      Express app: services (agent chat, proposals, risk, policy), llm/, routes/, repositories/
frontend/src/     React console: pages, components, hooks
database/         SQL migrations 001–006
rl-engine/        optional RL advisor (FastAPI + Gymnasium), training configs and evidence
evidence/         recorded runs and receipts
docs/             screenshots, brand, notes
```

## Limitations

- Testnet only; the contract has had no external audit.
- The protected reserve, gas limits and quotas are enforced by the backend, not on-chain.
- The live site is read-only for payments.

## Team

| Name | Role | GitHub |
| --- | --- | --- |
| Samprity Haque | Team member | — |
| Tanmoy Chowdhury Turjo | Team member | [@Turjo101365](https://github.com/Turjo101365) |

## Licence

Released under the [MIT licence](LICENSE).

## Acknowledgements

Built for Topic F (Agent Wallet) of the 2026 Shenzhen International FinTechathon. Everything ran on the Ethereum Sepolia testnet; RELAY has never handled real money.

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
