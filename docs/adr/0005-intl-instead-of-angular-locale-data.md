# ADR 0005: `Intl` pipes instead of Angular locale data

- Status: accepted
- Date: 2026-11-09

## Context

Angular's `CurrencyPipe` and `DatePipe` need locale data registered with `registerLocaleData`, which
lives in `@angular/common/locales/*` secondary entry points. In this setup those entry points are not
part of the federation import map, so importing them in the shell fails at runtime with
`Unable to resolve specifier '@angular/common/locales/pt'`. `toSignal` from
`@angular/core/rxjs-interop` fails in the same way (`ngDevMode is not defined`).

## Decision

Format with the platform: `mfMoney` and `mfDate` pipes in the shared library wrap `Intl.NumberFormat`
and `Intl.DateTimeFormat`. Money is BRL for `pt-BR` and USD for `en`. The shell avoids `toSignal` and
subscribes to router events directly.

## Consequences

- No locale bundles to ship or share, and the same output on every remote.
- New locales only need a currency mapping and a dictionary.
- Tests normalize the non-breaking space `Intl` puts after `R$`.
