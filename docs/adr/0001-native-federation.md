# ADR 0001: Native Federation instead of Webpack Module Federation

- Status: accepted
- Date: 2026-09-26

## Context

The shell must load independently built Angular applications at runtime. Angular 22 builds with the
esbuild-based `@angular/build` builder, so the Webpack-only Module Federation plugin is not an option
without giving up the modern toolchain.

## Decision

Use `@angular-architects/native-federation`. It follows the Module Federation mental model (host,
remotes, `exposes`, `shared`) but relies on ES modules and import maps, and works with the esbuild
builder.

## Consequences

- Remotes are plain Angular apps with a `federation.config.mjs`; they also run standalone.
- Only packages listed in the import map can be shared. Secondary entry points that are not shared
  (for example `@angular/core/rxjs-interop` or `@angular/common/locales/*`) break at runtime when
  imported by the host, even though they compile. See ADR 0005.
- Dev servers cache the shared bundles; after changing the shared library or federation config the
  dev servers have to be restarted.
