# MF Platform | Micro-frontends with Angular 22 and Native Federation

[Português](README.md) · **English**

An architecture showcase: a thin **shell** (host) loads three independent Angular applications,
**catalog**, **orders** and **analytics**, on demand at runtime using **Native Federation**. Each
remote is built, and can be deployed, on its own, yet all of them share one Angular, a typed event
bus, session, cart, i18n and theme. The UI is **bilingual (Portuguese / English, with a flag switcher)**
and has **light and dark themes**.

**Demo:** https://portfolio.brunoisaac.dev/angular-microfrontends/
(pick a profile on the sign-in screen; the profile decides which micro-frontends you can open).

![Analytics dashboard in dark theme](docs/screenshot.png)

## What it demonstrates

- **Shell + 3 remotes** (`projects/shell`, `catalog`, `orders`, `analytics`), each with its own
  `federation.config.mjs` exposing only `./routes`. They also run standalone.
- **Resilience**: when a remote fails to load, the shell shows a recovery page and the rest of the app
  keeps working ([ADR 0003](docs/adr/0003-resilient-remote-loading.md)).
- **Role-based access** (administrator, manager, viewer) through a functional `canMatch` guard that runs
  before the remote is downloaded.
- **Typed event contract** (`MfEventMap`) instead of imports between remotes. Remotes are lazy, so the
  bus keeps a bounded history; orders and analytics derive their state from it
  ([ADR 0002](docs/adr/0002-event-contract-and-shared-kernel.md)).
- **Shared library** (`@mf/shared`): contracts, bus, session, cart, i18n, theme, toasts and a UI kit
  (SVG icons, flags, an accessible language switcher).
- **Design system** with CSS tokens (`--mf-*`) and a dark theme
  ([ADR 0004](docs/adr/0004-design-tokens-and-theming.md)).
- **Quality**: ESLint with template/accessibility rules, Prettier, unit tests (Vitest) for every
  library and app, GitHub Actions CI.

![Home with live activity and architecture diagram](docs/screenshot-home.png)

## Stack

| Layer      | Technology                                                               |
| ---------- | ------------------------------------------------------------------------ |
| Framework  | Angular 22 (standalone, signals, native control flow, `inject()`)        |
| Federation | `@angular-architects/native-federation` (ES modules + import maps)       |
| State      | Signals, route-scoped stores and an event bus                            |
| Styling    | SCSS with CSS tokens, light and dark theme                               |
| Testing    | Vitest through `ng test`                                                 |
| Quality    | ESLint (`angular-eslint`), Prettier                                      |

## Structure

```
projects/
  shell/       host: layout, login, home, guards, remote loading
  catalog/     remote: products, filters, sorting (port 4201)
  orders/      remote: cart, checkout, history (port 4202)
  analytics/   remote: KPIs, SVG chart, ranking (port 4203)
  shared/      @mf/shared: contracts, bus, session, i18n, theme, UI kit, tokens
scripts/       start-all.mjs (dev) and build-all.mjs (single static site)
docs/adr/      architecture decision records
```

Every feature is lazy (`<feature>.routes.ts` with `loadChildren`/`loadComponent`), there are no
NgModules, and files keep their type suffix (`*.component.ts`, `*.service.ts`).

## Running it

```bash
npm install
npm start           # shell on :4200, remotes on :4201, :4202, :4203
npm test            # tests for every project
npm run lint
npm run build       # dist/site: shell + remotes under remotes/<name>/
```

After changing the `shared` library or any `federation.config.mjs`, restart `npm start`: the dev
server caches the shared bundles.

`npm run build:cf` produces the same site with `--base-href /angular-microfrontends/`, used for the
deploy.

## Architecture decisions

1. [Native Federation instead of Webpack Module Federation](docs/adr/0001-native-federation.md)
2. [Typed event contract and a small shared kernel](docs/adr/0002-event-contract-and-shared-kernel.md)
3. [A failing remote must not take the shell down](docs/adr/0003-resilient-remote-loading.md)
4. [Design tokens as CSS custom properties](docs/adr/0004-design-tokens-and-theming.md)
5. [`Intl` instead of Angular locale data](docs/adr/0005-intl-instead-of-angular-locale-data.md)

## License

MIT
