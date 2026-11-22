# ADR 0003: A failing remote must not take the shell down

- Status: accepted
- Date: 2026-10-09

## Context

Remotes are deployed separately, so any of them can be unreachable, mid-deploy or version-skewed.

## Decision

`remoteRoute()` wraps `loadRemoteModule` and catches failures. On error the route falls back to
`RemoteUnavailableComponent` (an accessible alert with a retry button) and the error is logged. Access
control is a functional `canMatch` guard (`roleGuard`) evaluated before the remote is even fetched:
anonymous users go to `/login`, under-privileged ones to `/forbidden`.

## Consequences

- Navigation, language, theme and the other remotes keep working when one remote is down. This was
  verified against a production build where a wrong remote URL produced the fallback page.
- Roles are enforced in the shell only. Real authorization still belongs to the backend.
