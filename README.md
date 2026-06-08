# Realtime Order Management API

A realtime order management domain for accepting unique trade orders, rejecting duplicate idempotency keys, and emitting order events.

## Stack

Node.js, MERN-style API, idempotent order intake

## Problem

Trading APIs must prevent duplicate submissions under retries while keeping status events available for streaming interfaces.

## Architecture

- OrderService validates incoming order commands.
- Orders are keyed by idempotency key.
- Accepted orders emit deterministic domain events.

## Implemented Production Readiness

- CI runs the Node test suite.
- Duplicate keys do not create extra order events.
- Validation rejects malformed order commands.

## Run And Test

```powershell
npm test
```

## Quality Gates

- Project-specific GitHub Actions workflow included under .github/workflows/ci.yml.
- Generated build outputs and dependency folders are excluded through .gitignore.
- Tests and validation commands are intentionally small enough to run during code review.

## Production Extension Points

- Add WebSocket transport.
- Persist orders in MongoDB or PostgreSQL.
- Add broker adapter interfaces and reconciliation jobs.

## Repository Hygiene

This repository contains original portfolio code only. It does not include employer source code, private resumes, generated binaries, local credentials, or large media files.

