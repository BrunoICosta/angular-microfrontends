# ADR 0004: Design tokens as CSS custom properties, no shadow DOM

- Status: accepted
- Date: 2026-11-14

## Context

Every micro-frontend has to look like one product, support light and dark themes and run standalone.

## Decision

- One SCSS partial (`projects/shared/styles/_base.scss`) defines tokens (`--mf-*`), buttons, badges,
  cards and form fields. The shell and each remote `@use` it, so standalone remotes look identical.
- Components use only tokens, never hard-coded colors. The theme is a `data-theme` attribute on
  `<html>`, owned by `ThemeService` (defaults to the OS preference, remembers an explicit choice).
- Components use default view encapsulation (emulated), not shadow DOM, so tokens cascade into remote
  components loaded at runtime.

## Consequences

- A new theme is a new token block, not a change in every component.
- Icons, flags, the language switcher and toasts are components in the shared kit, so remotes do not
  duplicate them.
