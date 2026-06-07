# Rival.io AVOS

Rival.io turns one business idea into:

- Venture model
- Monetization system
- Acquisition assets
- Opportunity queue
- Metrics
- Logs
- Repeatable operating loop

## Runtime Loop

Input → Model → Execute → Measure → Learn → Improve → Monetize

## Storage

Local JSON storage is in `data/rival-db.json`.
Event logs are in `logs/rival-events.log`.

This is intentionally mobile/UserLAnd compatible and avoids Docker, Postgres, Prisma engines, and native dependencies for V1.

## Upgrade Path

Replace `lib/store.js` with PostgreSQL later without changing the UI contract.
