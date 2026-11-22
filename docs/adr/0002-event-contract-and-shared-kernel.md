# ADR 0002: Typed event contract plus a small shared kernel

- Status: accepted
- Date: 2026-09-29

## Context

Catalog, orders and analytics need to cooperate (cart, orders, metrics) but must be deployable on
their own. Direct imports between remotes would couple their release cycles.

## Decision

- Remotes never import each other. They depend only on `@mf/shared`.
- Communication goes through `EventBusService` with a typed topic map (`MfEventMap`). Adding a topic
  is a non-breaking change.
- Remotes are lazy, so a remote that mounts late would miss earlier events. The bus therefore keeps a
  bounded `history(topic)` per topic and a chronological `feed()`. Analytics derives its whole state
  from the `order:placed` history; it never asks the orders remote for data.
- The only mutable state two remotes truly share, the cart, lives in the shared kernel as `CartStore`
  (catalog writes, orders reads). Everything else stays inside its remote.

## Consequences

- Orders and analytics are read models over an event log; replaying history is free.
- The shared library is a coordination point: every change to it is a change to all remotes, so it is
  kept small (contracts, bus, session, cart, i18n, theme, UI kit) and covered by unit tests.
- History is in memory only. Persisting it (for example to IndexedDB) would be a drop-in change inside
  the bus.
