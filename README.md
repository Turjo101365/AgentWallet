<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg?v=2">
    <img alt="RELAY · AgentWallet: Finance on autopilot — inside limits you signed." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">RELAY (AgentWallet)</h1>

<p align="center">Finance on autopilot, inside limits you signed: an AI treasury agent that can plan and pay, while a smart contract enforces every limit</p>

<p align="center">
  <img src="https://img.shields.io/badge/Ethereum-Sepolia-3C3C3D?logo=ethereum&logoColor=white" alt="Ethereum Sepolia">
  <img src="https://img.shields.io/badge/Solidity-0.8.24-363636?logo=solidity&logoColor=white" alt="Solidity 0.8.24">
  <img src="https://img.shields.io/badge/OpenZeppelin-5-4E5EE4?logo=openzeppelin&logoColor=white" alt="OpenZeppelin 5">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white" alt="Node.js and Express">
  <img src="https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB" alt="React 18">
  <img src="https://img.shields.io/badge/tests-390%20passing-2ea44f" alt="390 tests passing">
  <img src="https://img.shields.io/badge/site-live%20on%20Vercel-000000?logo=vercel&logoColor=white" alt="Site live on Vercel">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license">
</p>

<p align="center">Built for the <b>2026 Shenzhen International FinTechathon</b>, Topic F: Agent Wallet.</p>

| | |
|---|---|
| **Live evidence** | <https://agentwallet-judge.vercel.app/evidence> (no wallet needed) |
| **Live app** | <https://agentwallet-judge.vercel.app/> (explore mode, read-only for payments) |
| **Contract** | [0x3C93…582F on Etherscan](https://sepolia.etherscan.io/address/0x3C9389E704331B8a12381F9ab5A68a7F3F59582F) |
| **Repository** | <https://github.com/Turjo101365/AgentWallet> |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Evidence page: &quot;The AI plans. The owner authorizes. The contract enforces.&quot; with the public contract state">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Request lifecycle](#request-lifecycle)
- [Risk checks](#risk-checks)
- [Smart contract](#smart-contract)
- [Results](#results)
- [Quick start](#quick-start)
- [Deploy](#deploy)
- [Configuration](#configuration)
- [Reliability](#reliability)
- [Limitations](#limitations)
- [Security and privacy](#security-and-privacy)
- [Credits](#credits)
- [Team](#team)

## Overview

An AI that only suggests payments is not useful; an AI holding a private key is not safe. RELAY runs a crypto treasury the way a careful finance assistant would: **you ask → the AI plans and drafts → code checks every number → you sign → the contract enforces → the receipt is verified**.

Two rules hold everywhere: **the AI gets capabilities, not financial authority**, and **code decides every number**. The model can read, plan and draft, and it can tighten safety settings; it has no tool to sign, approve, execute, withdraw, loosen a limit or pay an address that is not on the allowlist.

### Key features

- **Plain-language assistant:** 17 typed tools on live wallet and chain data; the model must record a plan before any action.
- **Treasury plan:** the exact spendable amount after the protected reserve and commitments; bills ordered by overdue, priority and due date, each marked Fits or Defer with a reason.
- **Checked proposals:** every payment runs 14 named risk checks against a fresh, block-pinned chain snapshot.
- **One-signature approval:** the owner signs one exact transfer (EIP-712), and the contract itself verifies the signature.
- **Bounded automation:** recurring payments run only under a signed grant with a fixed amount, number of runs and expiry.
- **Owner controls:** pause, revoke a grant, emergency stop.
- **Public evidence:** live contract state, 12 receipts, 26 verification checks and the real risk engine, with no wallet needed.
- **Optional RL advisor:** DQN / PPO timing advice; advice only.

### Endpoints

| Method and path | Purpose |
|---|---|
| `POST /api/auth/nonce`, `POST /api/auth/verify`, `GET /api/auth/session` | Sign-In with Ethereum (EIP-4361) |
| `GET /api/config`, `GET /api/status`, `GET /api/wallet/state` | Chain, contract and wallet state |
| `POST /api/agent/chat`, `GET /api/agent/conversations` | Assistant turns and history |
| `GET /api/proposals`, `POST /api/proposals/{id}/approve`, `/reject` | Proposals and owner decisions |
| `GET /api/tasks`, `POST /api/tasks/{id}/authorize` | Scheduled payments and grant authorisation |
| `POST /api/assess`, `POST /api/analyze` | Risk assessment and treasury analysis |
| `GET /api/automation`, `POST /api/automation/pause`, `/resume` | Automation state |
| `GET /api/portfolio`, `/history`, `/prices`, `/spending` | Portfolio views |
| `GET /api/recipients`, `PUT /api/recipients/{address}/label` | Allowlisted recipients |
| `GET /api/transactions`, `POST /api/transactions/track` | Receipts and tracking |
| `GET /api/audit`, `GET /api/audit/verify` | Audit log and its verification |
| `/api/public/*` | Read-only evidence for judges |
| `/api/demo/*`, `/api/admin/*` | Hosted sandbox (currently off) and admin |
| `GET /health/live`, `GET /health/ready` | Liveness and readiness |

## Screenshots

Every page, one picture each. Captured from the live site in explore mode (demo wallet, Sepolia testnet, read-only).

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/entry.webp" alt="Entry: choose how to explore"><br><sub><b>Entry: choose how to explore</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/evidence.webp" alt="Public evidence"><br><sub><b>Public evidence</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/receipts.webp" alt="On-chain receipts"><br><sub><b>On-chain receipts</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/evidence-ai.webp" alt="AI &amp; risk analysis"><br><sub><b>AI &amp; risk analysis</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/guide.webp" alt="Judge guide"><br><sub><b>Judge guide</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/treasury.webp" alt="Treasury"><br><sub><b>Treasury</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/security.webp" alt="Security controls"><br><sub><b>Security controls</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/home.webp" alt="Home (explore mode)"><br><sub><b>Home (explore mode)</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/assistant.webp" alt="AI assistant"><br><sub><b>AI assistant</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/payments.webp" alt="Payments"><br><sub><b>Payments</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/automations.webp" alt="Automations"><br><sub><b>Automations</b></sub></td><td></td></tr>
</table>

## Architecture

```mermaid
flowchart LR
    O["Owner's browser + wallet"] --> W["React console (Vercel)"]
    J["Judge (no wallet)"] --> W
    W -- "HTTPS JSON, SIWE session" --> A["Express API (Render)"]
    A --> L["LLM tool loop<br/>17 typed tools"]
    L --> P["Policy + risk engine<br/>14 checks"]
    A --> P
    P --> X["Executor<br/>re-verify · simulate · send"]
    X --> C["AgentWallet.sol<br/>(Ethereum Sepolia)"]
    A --> DB[("PostgreSQL (Neon) or PGlite<br/>proposals, tasks, receipts, audit")]
    A -. "advice only" .-> RL["RL advisor (FastAPI)"]
```

| File | Responsibility |
|---|---|
| `contracts/src/AgentWallet.sol` | v2 contract: owner signatures, grants, allowlist, caps, pause — the final enforcement |
| `contracts/test/` | 53 Hardhat tests (v1 rules, v2 authorisation, swaps) |
| `backend/src/services/agentChatService.js`, `backend/src/llm/` | Tool loop, tool schemas, providers |
| `backend/src/services/policyService.js`, `riskEngine.js`, `treasuryMath.js` | Risk checks, treasury maths, Fits / Defer plan |
| `backend/src/services/executorService.js`, `signerProvider.js` | Re-verify authorisation, simulate, estimate gas, send |
| `backend/src/services/authService.js`, `middleware/` | SIWE sessions, rate limits, roles |
| `backend/src/routes/` | `api.js` (operator), `public.js` (evidence), `demo.js` (sandbox), `admin.js` |
| `database/migrations/` | SQL migrations 001–006 |
| `frontend/src/` | Console and evidence pages, wallet signing |
| `rl-engine/` | Optional RL advisor: Gymnasium environment, DQN / PPO training and evaluation |
| `evidence/` | Recorded Sepolia runs and receipts |

## Request lifecycle

An owner-approved payment:

```mermaid
sequenceDiagram
    participant O as Owner
    participant A as API
    participant M as Model
    participant R as Risk engine
    participant C as Contract
    O->>A: "Pay my supplier 0.0001 ETH"
    A->>M: conversation + tool schemas
    M->>A: record_plan → list_recipients → propose_transfer
    A->>R: 14 checks on a block-pinned snapshot
    R-->>A: pass, proposal stored
    A-->>O: proposal ready to sign
    O->>A: EIP-712 signature
    A->>R: all checks again
    A->>C: execute with the owner's signature
    C->>C: verify signature, deadline, allowlist, caps, single-use ID
    C-->>A: receipt
    A-->>O: verified receipt
```

## Risk checks

Every proposal is checked at creation, at owner approval, at grant approval and again just before execution. No balance or limit is ever taken from the client or the model.

| # | Check | Rule | On-chain too |
|---|---|---|---|
| 1 | `AGENT_ACTIVE` | The operator has not paused the agent | — |
| 2 | `CONTRACT_ACTIVE` | Contract not paused | ✓ |
| 3 | `EXECUTOR_AUTHORIZED` | Backend executor is the contract's agent | ✓ |
| 4 | `TOKEN_SUPPORTED` | Token enabled on-chain | ✓ |
| 5 | `RECIPIENT_VALID` | Not zero, the wallet itself or the executor | partly |
| 6 | `RECIPIENT_ALLOWLISTED` | On the on-chain allowlist | ✓ |
| 7 | `RECIPIENT_TYPE` | Contract recipients blocked unless policy allows | — |
| 8 | `AMOUNT_POSITIVE` | Amount above zero | ✓ |
| 9 | `PER_TX_LIMIT` | Within the per-transaction cap | ✓ |
| 10 | `DAILY_LIMIT` | Spent today + in-flight + amount within the daily cap | ✓ |
| 11 | `BALANCE_AND_RESERVE` | Balance covers amount + in-flight + reserve floor | — |
| 12 | `USD_DAILY_LIMIT` | Only if configured; fails closed on missing or stale prices | — |
| 13 | `GAS_PRICE` | Network fee within the configured maximum | — |
| 14 | `EXECUTOR_GAS` | Executor holds enough gas | — |

## Smart contract

`AgentWallet.sol` v2: Solidity 0.8.24 with OpenZeppelin 5 (`Ownable2Step`, `Pausable`, `ReentrancyGuard`, `SafeERC20`, `SignatureChecker`). The frozen v1 source is in `contracts/legacy/`.

| Part | Definition |
|---|---|
| Roles | Owner signs and controls; the agent (backend executor) can only submit what the owner authorised |
| Authorisation | One exact transfer (EIP-712 signature, deadline) or a grant with a run limit, a total limit and an expiry |
| Limits | Recipient allowlist, per-transaction cap, daily cap, single-use IDs |
| Controls | Pause, revoke grant, emergency stop |
| Guarantee | A stolen agent key or a compromised backend cannot pay anyone the owner did not authorise |

## Results

| Check | Command | Result |
|---|---|---|
| Smart contracts | `npm run test:contracts` | 53 passed |
| Backend (real local chain, PGlite) | `npm run test:backend` | 233 passed, 2 skipped by design |
| Frontend components | `npm run test:frontend` | 71 passed |
| RL engine | `npm run test:rl` | 25 passed |
| End-to-end | `npm run test:e2e` | 8 passed |
| On-chain run (Sepolia, 17 Oct 2026) | public evidence page | 12 transactions, 26/26 checks, including 6 refused attacks (replay, forged signature, non-owner signature, exhausted grant, outsider, unsigned transfer) |

Test results were recorded on 19 October 2026 (390 passing). The first v2 public run reverted out of gas at a UTC day boundary; nothing moved, and the fix (`DAY_BOUNDARY_GUARD_SECONDS`, a gas cap and a regression test) is disclosed in [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).

## Quick start

Runs fully local on a Hardhat chain with an embedded database: no API keys, testnet funds or Docker needed.

```bash
npm ci --prefix contracts && npm ci --prefix backend && npm ci --prefix frontend
cp backend/.env.example backend/.env

npm run chain          # terminal 1: local chain on 127.0.0.1:8545 (chain 31337)
npm run deploy:local   # terminal 2: deploy the contract, fund it, allowlist test accounts …
npm run dev:backend    # … then the API on http://127.0.0.1:4000
npm run dev:frontend   # terminal 3: console on http://localhost:5173
```

To act as owner, import Hardhat account #0 (a public test key, local chain only) into a browser wallet. Optional RL advisor: `pip install -r rl-engine/requirements.txt && npm run dev:rl`. All tests: `npm test`.

## Docker images

GitHub Actions (`.github/workflows/docker-publish.yml`) builds every image from `docker-compose.yml` on each push and pushes them to Docker Hub from `main` and from `v*` tags:

| Image | Dockerfile | Port |
|---|---|---|
| `<dockerhub-user>/agentwallet-backend` | `backend/Dockerfile` (built from the repo root) | 4000 |
| `<dockerhub-user>/agentwallet-frontend` | `frontend/Dockerfile` | 5173 |
| `<dockerhub-user>/agentwallet-chain` | `contracts/Dockerfile` (local Hardhat chain only) | 8545 |

The RL engine is not published: its Dockerfile stops the build when the trained checkpoints in `rl-engine/models/` are missing, and those are kept out of git. Build it locally after training with `docker compose build rl-engine`.

The published frontend calls `http://localhost:4000/api`; build it with `--build-arg VITE_API_URL=...` for another address. Keys and database settings are passed at run time; `.env` files are kept out of every image.

## Deploy

| Part | Service | Notes |
|---|---|---|
| Site | Vercel | Static React build of `frontend/`; `VITE_API_URL` points at the API |
| API | Render web service (free) | `node backend/src/server.js`, `APP_MODE=judge` (`render.yaml`) |
| Database | Neon PostgreSQL | `DATABASE_URL` with TLS |
| Chain | Ethereum Sepolia | Evidence and sandbox contracts, read-only RPC for evidence |
| Model | OpenAI `gpt-4.1-mini` | `LLM_API_KEY`, backend only |

The hosted deployment has execution disabled and every spending limit at 0. Check it with `GET /health/ready` (expects `"safeStopped": true`) and `GET /api/demo/status` (`"executionEnabled": false`). A new Sepolia deployment needs `CONFIRM_PUBLIC_DEPLOY=yes` and a new `DEPLOYMENTS_DIR`; the evidence deployments are frozen.

## Configuration

The backend validates its environment with zod at start-up and refuses invalid values; see `backend/.env.example`.

| Var | Default | Meaning |
|---|---|---|
| `APP_MODE` | `operator` | `operator` (full console) or `judge` (public evidence + demo) |
| `HOST`, `PORT`, `APP_ORIGIN`, `CORS_ORIGINS` | `127.0.0.1`, `4000`, `http://localhost:5173` | Listen address, SIWE domain, allowed origins |
| `DATABASE_URL`, `PGLITE_DIR` | empty → PGlite | PostgreSQL in production |
| `CHAIN_ID`, `RPC_URL`, `DEPLOYMENT_FILE` | 31337 | Only 31337, 84532 or 11155111; every mainnet ID is refused |
| `AGENT_KEYSTORE_FILE` / `AGENT_PRIVATE_KEY`, `LOCAL_DEV_AGENT_INDEX` | — | Executor credential (keystore preferred); dev account only on the local chain |
| `ALLOW_PUBLIC_TESTNET_EXECUTION` | `false` | Must be `true` before a public executor key is accepted |
| `BACKGROUND_JOBS` | — | Scheduler, indexer and snapshots in-process; off means no autonomous runs |
| `PROPOSAL_TTL_SECONDS`, `NATIVE_RESERVE_FLOOR_ETH`, `MAX_FEE_PER_GAS_GWEI`, `DAY_BOUNDARY_GUARD_SECONDS` | — | Proposal lifetime, reserve floor, gas price limit, no sends at the end of a UTC day |
| `LLM_PROVIDER`, `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY` | `none` | `openai-compatible`, `anthropic` or `none` |
| `LLM_MAX_MODEL_CALLS`, `LLM_TIMEOUT_MS` | 8 calls per turn | Bounds cost and loops |
| `PUBLIC_AI_ENABLED`, `PUBLIC_AI_DAILY_LIMIT` | — | Read-only public assistant and its quota |
| `RL_SERVICE_URL` | none | Optional RL advisor |
| `VITE_API_URL`, `VITE_APP_MODE` (frontend) | `http://localhost:4000/api` | API base URL; `judge` shows the evidence experience |

## Reliability

| Layer | What it does |
|---|---|
| Re-checks | All 14 checks run again at approval and just before execution, on fresh chain state |
| Execution | Simulate before sending, gas margin with a hard cap, no sends near a UTC day boundary |
| Idempotency | Single-use IDs on-chain and idempotency keys in the database prevent double payments |
| Model | Tool inputs re-validated with zod; outputs truncated; at most 8 model calls per turn |
| Database | Migrations apply in order inside one transaction on every start |
| Tests | 390 tests across contracts, backend, frontend, RL and end-to-end |

## Limitations

- Testnet only; the contract has had no external audit.
- The protected reserve, gas limits and quotas are enforced by the backend, not on-chain.
- The live site is read-only for payments; on-chain activity shown is historical (16–17 October 2026).
- The live backend sleeps when idle, so the first page load can take about a minute.

## Security and privacy

- The model never sees keys; the backend never holds the owner key.
- Every mainnet chain ID is refused; public testnet execution needs an explicit flag.
- Sessions use Sign-In with Ethereum with hashed session tokens; the API uses helmet, rate limits and zod validation.
- Keys and database URLs live in host settings only, never in `VITE_*` variables or the repository.

## Credits

- Built for Topic F (Agent Wallet) of the 2026 Shenzhen International FinTechathon. Everything ran on the Ethereum Sepolia testnet; RELAY has never handled real money.
- Open-source packages: OpenZeppelin Contracts, Hardhat, ethers, Express, zod, helmet, PGlite, React, Vite, Tailwind CSS, lucide-react, FastAPI, Gymnasium.
- Full technical documentation (architecture, threat model, transaction evidence, testing): [docs/DOCUMENTATION.md](docs/DOCUMENTATION.md).
- License: [MIT](LICENSE).

## Team

| Name | Role | GitHub |
|---|---|---|
| Samprity Haque | Team member | — |
| Tanmoy Chowdhury Turjo | Team member | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
